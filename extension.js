const vscode = require("vscode");
const path = require("path");

let steps = [];
let stepIndex = 0;
let typing = false;

async function typeLikeHuman(editor, text, inputSpeed) {
	typing = true;
	for (let i = 0; i < text.length; i++) {

		let speed = 20 + Math.random() * inputSpeed;

		if (text[i] === ' ' || text[i] === '\t') speed *= 0.3;

		await new Promise(resolve => setTimeout(resolve, speed));
		await editor.edit(edit => {
			edit.insert(editor.selection.active, text[i]);
		});
	}
	typing = false;
}

function activate(context) {

	const stepsPath = path.join(context.extensionPath, "steps.js");
	steps = require(stepsPath);

	let disposable = vscode.commands.registerCommand("autoType.next", async function () {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;
		if (typing) return;

		if (stepIndex >= steps.length) {
			//vscode.window.showInformationMessage("تمام شد! 🎉");
			return;
		}

		const text = steps[stepIndex] + "\n";
		stepIndex++;

		await typeLikeHuman(editor, text, 200);
	});

	context.subscriptions.push(disposable);
}

module.exports = { activate };
