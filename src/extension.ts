import * as vscode from 'vscode';
import { MothershipProvider, EnvironmentItem } from './treeProvider';
import { connectToEnvironment, syncFiles, stopEnvironment, resetEnvironment, destroyEnvironment } from './commands';

export function activate(context: vscode.ExtensionContext) {
    const mothershipProvider = new MothershipProvider();
    vscode.window.registerTreeDataProvider('mothership-environments', mothershipProvider);

    context.subscriptions.push(
        vscode.commands.registerCommand('mothership.refresh', () => mothershipProvider.refresh())
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('mothership.connect', (item: EnvironmentItem) => connectToEnvironment(item))
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('mothership.sync', (item: EnvironmentItem) => syncFiles(item))
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('mothership.stop', (item: EnvironmentItem) => stopEnvironment(item))
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('mothership.reset', (item: EnvironmentItem) => resetEnvironment(item))
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('mothership.destroy', (item: EnvironmentItem) => destroyEnvironment(item))
    );
}

export function deactivate() {}
