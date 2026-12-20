
const vscode = require('vscode');

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {

    console.log('HTML QuickSnips is now active!');

    const helloCommand = vscode.commands.registerCommand(
        'html-quicksnips.hello',
        function () {
            vscode.window.showInformationMessage(
                'Welcome to HTML QuickSnips! 🚀'
            );
        }
    );

    context.subscriptions.push(helloCommand);
}

function deactivate() {}

module.exports = {
    activate,
    deactivate
};
