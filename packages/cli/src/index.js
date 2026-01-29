#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { promisify } = require('util');

const copyFile = promisify(fs.copyFile);
const mkdir = promisify(fs.mkdir);
const readFile = promisify(fs.readFile);
const writeFile = promisify(fs.writeFile);
const exists = promisify(fs.exists);

// Define paths
const REGISTRY_PATH = path.resolve(__dirname, '../../registry/src/components'); // Assuming relative path
const CWD = process.cwd();

async function main() {
    const args = process.argv.slice(2);
    const command = args[0];

    if (command === 'add') {
        const componentName = args[1];
        if (!componentName) {
            console.error('Please specify a component name.');
            process.exit(1);
        }

        await addComponent(componentName);
    } else {
        console.log('Usage: ui-registry add <component-name>');
    }
}

async function addComponent(name) {
    console.log(`Adding component: ${name}...`);

    // 1. Check if component exists in registry
    // We'll look for both name.tsx
    const componentFileName = `${name}-section.tsx`; // Naming convention check
    const sourcePath = path.join(REGISTRY_PATH, componentFileName);

    if (!fs.existsSync(sourcePath)) {
        // Try without -section suffix
        const altSourcePath = path.join(REGISTRY_PATH, `${name}.tsx`);
        if (fs.existsSync(altSourcePath)) {
            await installComponent(name, `${name}.tsx`, altSourcePath);
            return;
        }

        console.error(`Component '${name}' not found in registry.`);
        console.error(`Checked: ${sourcePath} and ${altSourcePath}`);
        process.exit(1);
    }

    await installComponent(name, componentFileName, sourcePath);
}

async function installComponent(name, fileName, sourcePath) {
    // 2. Ensure target directory exists
    const targetDir = path.join(CWD, 'components', 'ui');
    if (!fs.existsSync(targetDir)) {
        await mkdir(targetDir, { recursive: true });
    }

    // 3. Copy file
    const targetPath = path.join(targetDir, fileName);
    try {
        const content = await readFile(sourcePath, 'utf8');
        await writeFile(targetPath, content);
        console.log(`✓ Installed ${fileName} to components/ui/`);

        // Check for utils dependency
        if (content.includes('@/lib/utils')) {
            console.log('  ! Note: This component requires "@/lib/utils". Ensure you have it.');
        }

    } catch (err) {
        console.error('Failed the write component file:', err);
    }
}

main();
