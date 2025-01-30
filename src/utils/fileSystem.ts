type FileSystemNode = {
  [key: string]: FileSystemNode | string;
};

export const fileSystem: FileSystemNode = {
  home: {
    "README.md":
      "Welcome to the virtual terminal! Use 'help' to see available commands.",
    documents: {
      "notes.txt": "These are your notes. You can edit them using 'echo'.",
    },
    downloads: {},
  },
};

export const currentPath: string[] = ["home"];

export const navigate = (dir: string): string | null => {
  const currentDir = getCurrentDirectory();
  if (dir === "..") {
    if (currentPath.length > 1) {
      currentPath.pop();
    }
  } else if (currentDir[dir] && typeof currentDir[dir] === "object") {
    currentPath.push(dir);
  } else {
    return `cd: no such directory: ${dir}`;
  }
  return null;
};

export const listFiles = (): string => {
  const dir = getCurrentDirectory();
  return Object.keys(dir).join("  ");
};

export const readFile = (filename: string): string => {
  const dir = getCurrentDirectory();
  if (dir[filename] && typeof dir[filename] === "string") {
    return dir[filename] as string;
  }
  return `cat: ${filename}: No such file`;
};

export const createFile = (filename: string, content: string = ""): string => {
  const dir = getCurrentDirectory();
  if (dir[filename]) {
    return `touch: ${filename} already exists`;
  }
  dir[filename] = content;
  return `File '${filename}' created.`;
};

export const createDirectory = (dirname: string): string => {
  const dir = getCurrentDirectory();
  if (dir[dirname]) {
    return `mkdir: cannot create directory ‘${dirname}’: File exists`;
  }
  dir[dirname] = {};
  return `Directory '${dirname}' created.`;
};

export const deleteFileOrDirectory = (name: string): string => {
  const dir = getCurrentDirectory();
  if (dir[name]) {
    delete dir[name];
    return `${name} removed.`;
  }
  return `rm: cannot remove ‘${name}’: No such file or directory`;
};

const getCurrentDirectory = (): FileSystemNode => {
  return currentPath.reduce((dir, subPath) => {
    if (typeof dir === "object" && subPath in dir) {
      return dir[subPath] as FileSystemNode;
    }
    return {};
  }, fileSystem);
};
