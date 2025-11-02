/* eslint-disable @typescript-eslint/no-explicit-any */
import Themes from '../../themes.json';
import { theme } from '../utils/theme';
import { instagram, github, linkedin } from './socials';
import {
  navigate,
  listFiles,
  readFile,
  createFile,
  createDirectory,
  deleteFileOrDirectory,
  currentPath,
  fileSystem,
} from './fileSystem';
import { getHistory, addToHistory } from './history';
import React from 'react';
import config from '../../config.json';
import { checkAndSetGreeting } from './greetings';
import { IntlShape } from 'react-intl';
import { fetchWeather } from '../hooks/useWeather';
import { FuelStation } from '../hooks/useFuel';
import skillsData from '../../public/skills.json';

// Persist FileSystem in localStorage
const saveFileSystem = () => {
  localStorage.setItem('fileSystem', JSON.stringify(fileSystem));
};

// Load FileSystem on initialization
(() => {
  const storedFS = localStorage.getItem('fileSystem');
  if (storedFS) {
    Object.assign(fileSystem, JSON.parse(storedFS));
  }
})();

let awaitingPassword = false;

export const processCommand = async (
  command: string,
  intl: IntlShape,
  setOutput: React.Dispatch<React.SetStateAction<{ command: string; result: string }[]>>,
  setLanguage: React.Dispatch<React.SetStateAction<string>>,
  setCurrentTheme: React.Dispatch<React.SetStateAction<(typeof Themes)[0] | null>>,
  setUsername: React.Dispatch<React.SetStateAction<string>>,
  projects: { title: string; description: string; link: string }[],
  blogEntries: { title: string; date: string; content: string; link: string }[],
  setIsProcessing: React.Dispatch<React.SetStateAction<boolean>>,
  fuelData: any, // ✅ Neue Props für Treibstoff-API
  fuelLoading: boolean,
  fuelError: boolean,
  fuelErrorMessage: string | null
) => {
  addToHistory(command);
  const [cmd, ...args] = command.split(' ');

  if (command.startsWith('weather')) {
    const city = command.split(' ')[1] || 'Holzwickede';
    const weatherResult = await fetchWeather(city, intl);
    setOutput(prev => [...prev, { command, result: weatherResult }]);
    return;
  }

  if (cmd === 'fuel') {
    if (fuelLoading) {
      setOutput(prev => [
        ...prev,
        {
          command,
          result: intl.formatMessage({ id: 'commands.loadingFuelData' }),
        },
      ]);
      return;
    }

    if (fuelError || fuelErrorMessage) {
      setOutput(prev => [
        ...prev,
        {
          command,
          result: fuelErrorMessage || intl.formatMessage({ id: 'commands.fuelError' }),
        },
      ]);
      return;
    }

    if (!fuelData || !fuelData.stations || fuelData.stations.length === 0) {
      setOutput(prev => [
        ...prev,
        {
          command,
          result: intl.formatMessage({ id: 'commands.noFuelStations' }),
        },
      ]);
      return;
    }

    // 💡 Tankstellen-Daten korrekt typisieren
    const stationList = fuelData.stations
      .map((station: FuelStation) => {
        // 🛠 Falls Straße oder Stadt fehlt → Ersatzwert
        const address =
          [station.street, station.houseNumber, station.place].filter(Boolean).join(' ') ||
          'Unbekannte Adresse';

        return `${station.brand}: ${station.price.toFixed(3)} € @ ${address}`;
      })
      .join('\n');

    setOutput(prev => [
      ...prev,
      {
        command,
        result: `${intl.formatMessage({
          id: 'commands.fuelResults',
        })}\n${stationList}`,
      },
    ]);
    return;
  }

  if (awaitingPassword) {
    if (command === config.password) {
      awaitingPassword = false;
      try {
        setIsProcessing(true);
        const res = await fetch('/resume.md');
        if (!res.ok) throw new Error('File not found.');
        const text = await res.text();

        const lines = text.split('\n');
        let combinedOutput = '';
        lines.forEach((line, index) => {
          setTimeout(() => {
            combinedOutput += line + '\n';
            setOutput(prev => [
              ...prev.slice(0, -1),
              { command: 'resume', result: combinedOutput.trim() },
            ]);

            if (index === lines.length - 1) {
              setIsProcessing(false);
            }
          }, index * 500);
        });
      } catch (error) {
        setOutput(prev => [
          ...prev,
          {
            command: 'resume',
            result: intl.formatMessage({ id: 'commands.fileNotFound' }, { fileName: 'resume.md' }),
          },
          { command: 'resume', result: (error as Error).message },
        ]);
        setIsProcessing(false);
      }
    } else {
      setOutput(prev => [
        ...prev,
        { command: 'resume', result: intl.formatMessage({ id: 'commands.incorrectPassword' }) },
      ]);
      awaitingPassword = false;
    }
    return;
  }

  if (command === 'resume') {
    awaitingPassword = true;
    setOutput(prev => [
      ...prev,
      { command, result: intl.formatMessage({ id: 'commands.enterPasswordPrompt' }) },
    ]);
    return;
  }

  if (cmd === 'blog') {
    if (blogEntries.length === 0) {
      setOutput(prev => [
        ...prev,
        {
          command,
          result: intl.formatMessage({ id: 'commands.noBlogEntries' }),
        },
      ]);
      return;
    }

    const blogList = blogEntries
      .map(entry => `\n ${entry.title} (${entry.date}): \n ${entry.content} \n (${entry.link})`)
      .join('\n');

    setOutput(prev => [
      ...prev,
      {
        command,
        result: `${intl.formatMessage({
          id: 'commands.blogEntries',
        })}\n${blogList}`,
      },
    ]);
    return;
  }

  if (cmd === 'projects') {
    if (projects.length === 0) {
      setOutput(prev => [
        ...prev,
        { command, result: intl.formatMessage({ id: 'commands.noProjects' }) },
      ]);
      return;
    }

    const projectList = projects
      .map(project => `\n ${project.title}: \n ${project.description} \n (${project.link})`)
      .join('\n');

    setOutput(prev => [
      ...prev,
      {
        command,
        result: `${intl.formatMessage({
          id: 'commands.projects',
        })}\n${projectList}`,
      },
    ]);
    return;
  }

  if (cmd === 'history') {
    setOutput(prev =>
      Array.isArray(prev)
        ? [...prev, { command, result: getHistory().join('\n') }]
        : [{ command, result: getHistory().join('\n') }]
    );
    return;
  }

  if (cmd === 'set' && args[0] === 'lang') {
    if (!args[1] || (args[1] !== 'en' && args[1] !== 'de')) {
      setOutput(prev => [
        ...prev,
        {
          command,
          result: `${intl.formatMessage({ id: 'commands.setLanguage' })}`,
        },
      ]);
      return;
    }

    const newLanguage = args[1];
    localStorage.setItem('language', newLanguage);
    setLanguage(newLanguage);

    setOutput(prev => [
      ...prev,
      {
        command,
        result: `${intl.formatMessage({ id: 'commands.languageSetted' })} ${
          newLanguage === 'en' ? 'English' : 'Deutsch'
        }.`,
      },
    ]);

    return;
  }

  if (cmd === 'theme') {
    theme(args, selectedTheme => {
      const theme = Themes.find(t => t.name.toLowerCase() === selectedTheme.toLowerCase());

      if (theme) {
        setCurrentTheme(theme);
        return intl.formatMessage({ id: 'commands.setTheme' }, { theme: theme.name });
      } else {
        return intl.formatMessage({ id: 'commands.themeNotFound' }, { theme: selectedTheme });
      }
    })
      .then(result =>
        setOutput(prev =>
          Array.isArray(prev) ? [...prev, { command, result }] : [{ command, result }]
        )
      )
      .catch(err =>
        setOutput(prev =>
          Array.isArray(prev)
            ? [...prev, { command, result: err.message }]
            : [{ command, result: err.message }]
        )
      );

    return;
  }

  if (cmd === 'set' && args[0] === 'name') {
    if (args.length < 2) {
      setOutput(prev =>
        Array.isArray(prev)
          ? [...prev, { command, result: 'Error: Please provide a name.' }]
          : [{ command, result: 'Error: Please provide a name.' }]
      );
      return;
    }
    const newName = args.slice(1).join(' ');
    setUsername(newName);
    localStorage.setItem('username', newName);
    setOutput(prev =>
      Array.isArray(prev)
        ? [...prev, { command, result: `Username updated to "${newName}".` }]
        : [{ command, result: `Username updated to "${newName}".` }]
    );
    return;
  }

  // Begrüßung für wiederkehrende Nutzer auslagern
  checkAndSetGreeting(setOutput, intl);

  if (cmd === 'email') {
    const emailAddress = config.email;
    window.location.href = `mailto:${emailAddress}`;
    setOutput(prev => [
      ...prev,
      {
        command,
        result: intl.formatMessage({ id: 'commands.email' }, { email: emailAddress }),
      },
    ]);
    return;
  }

  if (cmd === 'instagram') {
    const result = await instagram();
    setOutput(prev =>
      Array.isArray(prev) ? [...prev, { command, result }] : [{ command, result }]
    );
    return;
  }

  if (cmd === 'github') {
    const result = await github();
    setOutput(prev =>
      Array.isArray(prev) ? [...prev, { command, result }] : [{ command, result }]
    );
    return;
  }

  if (cmd === 'linkedin') {
    const result = await linkedin();
    setOutput(prev =>
      Array.isArray(prev) ? [...prev, { command, result }] : [{ command, result }]
    );
    return;
  }

  if (cmd === 'skills') {
    const formatSection = (title: string, items: { name: string; level: number }[]) => {
      const icons: Record<string, string> = {
        frontend: '🔧',
        accessibility: '♿',
        tools: '🧰',
      };
      const icon = icons[title.toLowerCase()] || '💡';
      const list = items
        .map(
          skill =>
            `• ${skill.name.padEnd(20, '.')} ${'★'.repeat(skill.level)}${'☆'.repeat(
              5 - skill.level
            )}`
        )
        .join('\n');

      return `\n${icon} ${title.charAt(0).toUpperCase() + title.slice(1)}\n${list}`;
    };

    const outputSections = Object.entries(skillsData)
      .map(([section, skills]) => formatSection(section, skills as any))
      .join('\n');

    setOutput(prev => [...prev, { command, result: outputSections.trim() }]);
    return;
  }

  let response = '';
  switch (cmd.toLowerCase()) {
    case 'help':
      response = `${intl.formatMessage({
        id: 'commands.availableCommands',
      })}\n  - help: ${intl.formatMessage({
        id: 'commands.help',
      })}\n  - clear: ${intl.formatMessage({
        id: 'commands.clear',
      })}\n  - about: ${intl.formatMessage({
        id: 'commands.about',
      })}\n  - theme: ${intl.formatMessage({
        id: 'commands.theme',
      })}\n  - set name [name]: ${intl.formatMessage({
        id: 'commands.setName',
      })}\n  - instagram: ${intl.formatMessage({
        id: 'commands.instagram',
      })}\n  - github: ${intl.formatMessage({
        id: 'commands.github',
      })}\n  - linkedin: ${intl.formatMessage({
        id: 'commands.linkedin',
      })}\n  - history: ${intl.formatMessage({
        id: 'commands.history',
      })}\n  - ls: ${intl.formatMessage({
        id: 'commands.ls',
      })}\n  - cd [dir]: ${intl.formatMessage({
        id: 'commands.cd',
      })}\n  - cat [file]: ${intl.formatMessage({
        id: 'commands.cat',
      })}\n  - touch [file]: ${intl.formatMessage({
        id: 'commands.touch',
      })}\n  - mkdir [dir]: ${intl.formatMessage({
        id: 'commands.mkdir',
      })}\n  - rm [name]: ${intl.formatMessage({
        id: 'commands.rm',
      })}\n  - pwd: ${intl.formatMessage({
        id: 'commands.pwd',
      })}\n  - echo \\"text\\" > file: ${intl.formatMessage({
        id: 'commands.echo',
      })}\n  - skills: ${intl.formatMessage({
        id: 'commands.skills',
      })}`;
      break;
    case 'about':
      response = 'This is a console-like web app built with React.';
      break;
    case 'clear':
      setOutput([]);
      return;
    case 'hello':
      response = intl.formatMessage({ id: 'terminal.welcomeMessage' });
      break;
    case 'ls':
      response = listFiles().join('\n');
      break;
    case 'cd':
      response =
        args.length === 0
          ? intl.formatMessage({ id: 'commands.cdMissing' })
          : navigate(args[0]) || '';
      break;
    case 'cat':
      response =
        args.length === 0 ? intl.formatMessage({ id: 'commands.catMissing' }) : readFile(args[0]);
      break;
    case 'touch':
      response =
        args.length === 0
          ? intl.formatMessage({ id: 'commands.touchMissing' })
          : createFile(args[0]);
      break;
    case 'mkdir':
      response =
        args.length === 0
          ? intl.formatMessage({ id: 'commands.mkdirMissing' })
          : createDirectory(args[0]);
      break;
    case 'rm':
      response =
        args.length === 0
          ? intl.formatMessage({ id: 'commands.rmMissing' })
          : deleteFileOrDirectory(args[0]);
      break;

    case 'pwd':
      response = intl.formatMessage({ id: 'commands.pwd' }, { path: `/${currentPath.join('/')}` });
      break;
    default:
      response = `${intl.formatMessage({
        id: 'commands.unknownCommand',
      })}`;
  }

  saveFileSystem();
  setOutput(prev =>
    Array.isArray(prev) ? [...prev, { command, result: response }] : [{ command, result: response }]
  );
};
