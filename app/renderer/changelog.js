// Release notes, shown in "What's new" and on the website's changelog page.
'use strict';

const CHANGELOG = [
  {
    version: '2.3.2',
    date: '2026-12-12',
    title: 'Bloxcode Graphite 2.0',
    intro: 'A second Graphite theme with brighter code colors.',
    sections: [
      ['New', [
        '<b>Bloxcode Graphite 2.0:</b> the same near-black look with red accents, with code colors in the style of Gemini: purple keywords, blue functions, green strings, yellow Roblox globals and gray comments.',
        'Pick it under Settings → Appearance. Graphite stays the default.',
      ]],
    ],
  },
  {
    version: '2.3.1',
    date: '2026-12-12',
    title: 'Red everywhere',
    intro: 'The last places with the old colors now match the new look.',
    sections: [
      ['Fixed', [
        'The update window at startup now uses the new red and graphite colors.',
        'The floating play test window, the update notice in the status bar and the package icons match the new look.',
      ]],
    ],
  },
  {
    version: '2.3.0',
    date: '2026-12-11',
    title: 'A new look in red',
    intro: 'Bloxcode has a new logo and a new default theme, Bloxcode Graphite: near black with red accents.',
    sections: [
      ['New', [
        '<b>New logo:</b> the Bloxcode block is now red, in the app, the taskbar, the installer and on the website.',
        '<b>Bloxcode Graphite</b> is the new default theme: near black, red for the active tab and buttons, a thin white cursor, and a quiet status bar with a red dot while Studio is connected.',
        'If you picked a theme yourself, Bloxcode keeps it. Bloxcode Night and all other themes are still under Settings → Appearance.',
        'The Studio plugin has the new logo in the toolbar and uses the new red for Code Mode. It updates itself the next time you start Bloxcode.',
        'The website has the new look too, and the home page now plays like a film.',
      ]],
    ],
  },
  {
    version: '2.2.0',
    date: '2026-12-11',
    title: 'Auto end and a faster Claude',
    intro: 'Blocks close themselves while you type, and Claude answers faster with fewer tokens.',
    sections: [
      ['New', [
        '<b>Auto end:</b> press Enter after <code>function()</code>, <code>then</code>, <code>do</code> or <code>repeat</code> and Bloxcode adds the matching <code>end</code> (or <code>until</code>) below, also <code>end)</code> for <code>:Connect(function()</code>.',
        '<b>Block suggestions:</b> picking <code>function</code>, <code>if</code>, <code>for</code>, <code>while</code> or <code>repeat</code> from the suggestions inserts the whole block. Tab jumps to the next spot to fill in.',
        '<b>Auto indent:</b> the line after a block opener is indented for you, and <code>end</code>, <code>else</code> and <code>until</code> move back out.',
        'Both can be turned off under Settings → Editor.',
      ]],
      ['Claude', [
        '<b>Speed picker</b> in the Claude panel: Fast and Balanced use Sonnet (quicker, about half the cost), Thorough uses Opus for hard problems. Balanced is the new default.',
        'Claude works more efficiently: fewer tool calls, no re-reading of scripts it just edited, small edits instead of rewriting whole scripts, and play tests only when they help.',
        'get_status now shows the open script, the cursor line and the error counts in one call.',
        'With an API key, old tool results are cleared from long chats automatically.',
      ]],
    ],
  },
  {
    version: '2.1.0',
    date: '2026-11-19',
    title: 'Remote map, templates and smarter code',
    intro: 'See how your game talks between server and client, start features from tested templates, and catch more mistakes while you type.',
    sections: [
      ['New', [
        '<b>Remote map:</b> every RemoteEvent and RemoteFunction with the scripts that fire and listen to it. Warnings when the server uses client data without checking it, when nobody listens, or when a call is on the wrong side.',
        '<b>Templates:</b> leaderstats with saving, collectible coins, a shop GUI with server-checked purchases, obby checkpoints, kill bricks, a round system, day and night, sprint, a door with a prompt and Cmdr admin commands. One click, one undo step.',
        '<b>Tags & attributes:</b> every CollectionService tag and attribute in your place, with the objects that use them. Select them all in Studio with one click.',
        '<b>Selene linter:</b> warnings about common mistakes next to the type errors.',
        '<b>Color previews:</b> a swatch next to Color3.fromRGB, Color3.new and Color3.fromHex. Click it to pick a new color.',
        '<b>Ctrl+click on instance paths</b> like workspace.Map.Door or Remotes:WaitForChild("Buy") selects the object in the Explorer and in Studio, and opens scripts.',
      ]],
      ['Claude', [
        'New tools: get_remote_map, get_tags_and_attributes, list_templates and insert_template.',
      ]],
    ],
  },
  {
    version: '2.0.2',
    date: '2026-11-19',
    title: 'Discord Rich Presence',
    sections: [['New', ['<b>Discord Rich Presence</b> is switched on: turn it on under Settings → Discord to show "Editing Main.server.luau in My Obby" on your profile, with a Claude badge while Claude is working.']]],
  },
  {
    version: '2.0.1',
    date: '2026-11-18',
    title: 'Claude sign-in fix',
    sections: [['Fixed', ['"Install & sign in" in the Claude panel showed the Windows error "sign-in\ could not be found" instead of opening the sign-in window.']]],
  },
  {
    version: '2.0.0',
    date: '2026-11-18',
    title: 'Bloxcode 2.0',
    intro: 'The biggest update yet: themes, real Luau type checking, search across all scripts, play tests from Bloxcode, GitHub publishing and a much more capable Claude.',
    sections: [
      ['New', [
        '<b>Themes:</b> the new Bloxcode Night and Bloxcode Day, Dark+, Light+, Roblox Studio Dark, One Dark, Dracula, Monokai, GitHub Dark, Solarized Light and High Contrast, any accent color, and import of VS Code themes.',
        '<b>Settings page</b> (Ctrl+,) for fonts, font size, line height, ligatures, minimap, word wrap, cursor and more.',
        '<b>Luau language server</b> (luau-lsp): type errors while you type, hover info with Roblox API docs, smarter autocomplete, Go to Definition (F12), Find References (Shift+F12) and Rename Symbol (F2) across scripts.',
        '<b>Output panel</b> (Ctrl+J) with prints, warnings and errors from Studio and play tests. Click an error to jump to the line.',
        '<b>Problems panel</b> with every type error, and error counts in the Explorer and on tabs.',
        '<b>Search & Replace</b> in all scripts (Ctrl+Shift+F) with match case, whole word, regex and a path filter. Replace All is one undo step in Studio.',
        '<b>Command palette</b> (Ctrl+Shift+P) with every action.',
        '<b>Play tests from Bloxcode:</b> Play (F5), Run (F8) and Stop (Shift+F5) right in the title bar.',
        '<b>Test mode:</b> Play brings Studio to the front, and a small floating window shows Stop, errors and the Output while you play.',
        '<b>Script history:</b> earlier versions of every script, who changed them (you, Claude or Studio), a side-by-side diff and one-click restore.',
        '<b>Properties panel:</b> edit properties, attributes and tags of the selected object.',
        '<b>Split editor</b> (Ctrl+\\) to see two scripts side by side.',
        '<b>GitHub:</b> sign in, create a repository and publish your scripts with one click. The layout works with Rojo too.',
        '<b>Discord Rich Presence</b> (optional, switched on in 2.0.2).',
        '<b>Setup assistant</b> on first start, and this window after every update.',
      ]],
      ['Claude', [
        '34 tools instead of 17: Claude can now run play tests and read their output, run Luau in Studio or inside a running test, undo and redo, check type errors, build whole GUIs in one step, search and replace across scripts, read several scripts at once, see the code you selected, insert assets, restore earlier versions and publish to GitHub.',
        '<b>Review changes:</b> see every script change from Claude as a diff and accept or reject it.',
        'MCP resources and ready-made prompts (build a feature, fix errors, review code, secure remotes) for Claude Desktop and Claude Code.',
        'Better instructions, so Claude follows Roblox best practices and checks its own work.',
        '"Ask Claude about this code" in the editor\'s right-click menu.',
      ]],
      ['Fixed', [
        'Websites can no longer send commands to the local Bloxcode server.',
        'Claude\'s answers no longer get lost when Studio reloads the Explorer.',
        'If a script changes in Studio and Bloxcode at the same time, you now choose which version to keep in a side-by-side view.',
        'Big places load much faster and Studio stays responsive while they load, with a progress bar.',
      ]],
    ],
  },
  {
    version: '1.3.0',
    date: '2026-11-03',
    title: 'Chat with Claude in Bloxcode',
    sections: [['New', ['Chat with Claude right in the Claude panel, with your Claude plan (Claude Code) or an API key.', 'Bloxcode for Mac.']]],
  },
  {
    version: '1.2.0',
    date: '2026-11-01',
    title: 'Code with Claude',
    sections: [['New', ['Bloxcode is an MCP server: Claude Desktop and Claude Code can read and change your place.', 'Studio output (also from play tests) is forwarded to Bloxcode.']]],
  },
  {
    version: '1.1.0',
    date: '2026-11-01',
    title: 'Auto updates and Wally',
    sections: [['New', ['Bloxcode updates itself on startup, like Discord.', 'Install Wally packages (Cmdr, Knit, Promise, …) with one click.', 'Everything in English.']]],
  },
  {
    version: '1.0.0',
    date: '2026-11-01',
    title: 'First release',
    sections: [['New', ['Code Mode: scripts you open in Studio open in Bloxcode.', 'Live Explorer with two-way sync.', 'Luau editor based on Monaco.']]],
  },
];
