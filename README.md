# RegiGrid

This is out Final Year Project (FYP) which we will be working on till the end of our final year. The project is about a web and mobile application which will enhance the already existing Learning Management System (LMS) of our university.

## Getting Started

1. Clone the repository
2. Install the dependencies
3. Run the project

### Prerequisites

1. [Node.js](https://nodejs.org/en/download/current)
2. npm (Comes with node.js)
3. [Docker Desktop](https://www.docker.com/products/docker-desktop/)
4. [Git](https://git-scm.com/download/win)
5. [Github Desktop](https://desktop.github.com/)
6. [Node Version Manager (NVM)](https://github.com/coreybutler/nvm-windows/releases) (To be installed after Node.js)

### Installing

1. [Clone the repository](#clone-the-repository)

2. [Install the dependencies](#install-the-dependencies)

3. [Run the project](#run-the-project)

### Steps for Installing

#### Clone the repository

```bash
git clone
```

#### Install the dependencies

Download the 18.18.2 Node.js version

```bash
nvm install 18.18.2
```

Select the version

```bash
nvm use 18.18.2
```

Install the CLIs

```bash
npm i -g @angular/cli @nestjs/cli
```

Install the dependencies

```bash
npm install
```

#### Run the project

Run the docker database

```bash
docker-compose up
```

Run the migrations

```bash
npx prisma migrate dev
```

Run the project

```bash
npm run dev
```
