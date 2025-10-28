#!/usr/bin/env node

const { Command } = require('commander');
const inquirer = require('inquirer');
const fs = require('fs');
const path = require('path');

const program = new Command();

// --- Configuration ---
const TEMPLATES = {
    'node-api': {
        description: 'Basic Node.js API structure with Express',
        files: [
            { name: 'index.js', content: `
const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello from Xeo-Project-Template Node.js API!');
});

app.listen(port, () => {
  console.log(\`Server listening at http://localhost:\${port}\`);
});
`},
            { name: 'package.json', content: JSON.stringify({
                name: 'node-api-project',
                version: '1.0.0',
                description: 'A basic Node.js API project created by Xeo-Project-Template',
                main: 'index.js',
                scripts: {
                    start: 'node index.js'
                },
                keywords: ['xeo', 'template', 'node', 'express'],
                author: 'xeo studio',
                license: 'ISC',
                dependencies: {
                    express: '^4.17.1'
                }
            }, null, 2)},
            { name: '.gitignore', content: `
node_modules
.env
`},
            { name: 'README.md', content: `
# Node.js API Project

This project was quickly scaffolded using **Xeo-Project-Template** by **xeo studio**.

## Getting Started

1. Install dependencies: \`npm install\`
2. Start the server: \`npm start\`
`}
        ]
    },
    // Future templates will be added here (e.g., 'react-app', 'python-backend')
};

// --- Core Logic ---

/**
 * Creates the project directory and writes template files.
 * @param {string} projectName 
 * @param {string} templateName 
 */
function createProject(projectName, templateName) {
    const projectPath = path.join(process.cwd(), projectName);

    if (fs.existsSync(projectPath)) {
     console.error(`\nError: Directory '${projectName}' already exists.`);
        process.exit(1);
    }

    console.log(`\nCreating project directory: ${projectName}`);
    fs.mkdirSync(projectPath);

    const template = TEMPLATES[templateName];
    
    template.files.forEach(file => {
        const filePath = path.join(projectPath, file.name);
        // Special handling for package.json to ensure correct project name
        let contentToWrite = file.content;
        if (file.name === 'package.json') {
            const pkg = JSON.parse(file.content);
            pkg.name = projectName;
            contentToWrite = JSON.stringify(pkg, null, 2);
        }
        
        fs.writeFileSync(filePath, contentToWrite.trim());
        console.log(`  - Created ${file.name}`);
    });

    console.log(`\n✅ Project '${projectName}' created successfully using the '${templateName}' template.`);
    console.log(`\nNext steps:`);
    console.log(`  cd ${projectName}`);
    console.log(`  npm install (if applicable)`);
    console.log(`  Start coding!`);
    console.log(`\nPowered by xeo studio.`);
}

// --- CLI Commands ---

program
    .name('xeo-template')
    .description('A powerful CLI for project scaffolding by xeo studio.')
    .version('1.0.0');

program
    .command('create [projectName]')
    .description('Create a new project from a template.')
    .action(async (projectName) => {
        if (!projectName) {
            const answer = await inquirer.prompt([
                {
                    type: 'input',
                    name: 'name',
                    message: 'Enter the project name:',
                    validate: input => input.length > 0 ? true : 'Project name cannot be empty.'
                }
            ]);
            projectName = answer.name;
        }

        const templateChoices = Object.keys(TEMPLATES).map(key => ({
            name: key + ' - ' + TEMPLATES[key].description,
            value: key
        }));

        const answers = await inquirer.prompt([
            {
                type: 'list',
                name: 'template',
                message: 'Select a project template:',
                choices: templateChoices
            }
        ]);

        createProject(projectName, answers.template);
    });

program.parse(process.argv);
