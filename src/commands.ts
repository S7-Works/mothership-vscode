import * as vscode from 'vscode';
import { EnvironmentItem } from './treeProvider';

function runCommandInTerminal(command: string, environment: EnvironmentItem) {
    if (!environment || !environment.label) {
        vscode.window.showErrorMessage('No environment selected.');
        return;
    }
    const terminal = vscode.window.createTerminal(`Mothership: ${environment.label}`);
    terminal.sendText(`mothership ${command} ${environment.label}`);
    terminal.show();
}

export function connectToEnvironment(item: EnvironmentItem) {
    runCommandInTerminal('connect', item);
}

export function syncFiles(item: EnvironmentItem) {
    runCommandInTerminal('sync', item);
}

export function stopEnvironment(item: EnvironmentItem) {
    runCommandInTerminal('stop', item);
}

export function resetEnvironment(item: EnvironmentItem) {
    runCommandInTerminal('reset', item);
}

export function destroyEnvironment(item: EnvironmentItem) {
    vscode.window.showWarningMessage(
        `Are you sure you want to destroy the environment '${item.label}'? This action cannot be undone.`,
        { modal: true },
        "Destroy"
    ).then(selection => {
        if (selection === 'Destroy') {
            runCommandInTerminal('destroy', item);
        }
    });
}