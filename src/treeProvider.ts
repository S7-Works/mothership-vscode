import * as vscode from 'vscode';
import { exec } from 'child_process';
import * as path from 'path';

export class MothershipProvider implements vscode.TreeDataProvider<EnvironmentItem> {
    private _onDidChangeTreeData: vscode.EventEmitter<EnvironmentItem | undefined | null | void> = new vscode.EventEmitter<EnvironmentItem | undefined | null | void>();
    readonly onDidChangeTreeData: vscode.Event<EnvironmentItem | undefined | null | void> = this._onDidChangeTreeData.event;

    refresh(): void {
        this._onDidChangeTreeData.fire();
    }

    getTreeItem(element: EnvironmentItem): vscode.TreeItem {
        return element;
    }

    getChildren(element?: EnvironmentItem): Thenable<EnvironmentItem[]> {
        return new Promise(resolve => {
            exec('mothership ls', (err, stdout, stderr) => {
                if (err) {
                    vscode.window.showErrorMessage(`Error fetching Mothership environments: ${stderr}`);
                    resolve([]);
                    return;
                }
                const environments = stdout.split('\n')
                    .filter(line => line.startsWith('- ID:'))
                    .map(line => {
                        const parts = line.split(', Status: ');
                        const id = parts[0].replace('- ID: ', '').trim();
                        const status = parts[1].trim();
                        return new EnvironmentItem(id, status, vscode.TreeItemCollapsibleState.None);
                    });
                resolve(environments);
            });
        });
    }
}

export class EnvironmentItem extends vscode.TreeItem {
    constructor(
        public readonly label: string,
        public readonly status: string,
        public readonly collapsibleState: vscode.TreeItemCollapsibleState
    ) {
        super(label, collapsibleState);
        this.tooltip = `${this.label} - ${this.status}`;
        this.description = this.status;
        this.contextValue = 'environment'; // Used for context menu targeting

        // Set icon based on status
        if (status.toLowerCase() === 'running') {
            this.iconPath = {
                light: path.join(__filename, '..', '..', 'images', 'status-running.svg'),
                dark: path.join(__filename, '..', '..', 'images', 'status-running.svg')
            };
        } else {
            this.iconPath = {
                light: path.join(__filename, '..', '..', 'images', 'status-stopped.svg'),
                dark: path.join(__filename, '..', '..', 'images', 'status-stopped.svg')
            };
        }
    }
}
