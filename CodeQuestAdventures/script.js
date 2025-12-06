document.addEventListener('DOMContentLoaded', () => {
    const content = document.getElementById('content');

    const characters = [
        { id: 'coder', name: 'The Coder', description: 'Writes clean code and strikes fast.', stats: { hp: 100, attack: 10 } },
        { id: 'hacker', name: 'The Hacker', description: 'Finds exploits and bypasses defenses.', stats: { hp: 80, attack: 15 } },
        { id: 'debugger', name: 'The Debugger', description: 'Fixes issues and heals corrupt data.', stats: { hp: 120, attack: 5 } },
        { id: 'architect', name: 'The Architect', description: 'Designs complex systems to crush bugs.', stats: { hp: 90, attack: 12 } }
    ];

    const quests = [
        { id: 1, title: 'The Infinite Loop', description: 'Escape the loop before your stack overflows!', reward: 'Golden Semicolon' },
        { id: 2, title: 'Bug Hunt', description: 'Find and squash 10 bugs in the legacy codebase.', reward: 'Debugger Shield' },
        { id: 3, title: 'Database Migration', description: 'Safely migrate data without losing a single bit.', reward: 'Data Amulet' },
        { id: 4, title: 'Deploy to Production', description: 'Deploy on a Friday evening without crashing the server.', reward: 'DevOps Cape' }
    ];

    // Simple state management
    const state = {
        screen: 'start',
        selectedCharacter: null,
        currentQuest: null,
        inventory: [],
        questLog: [] // Track completed quests
    };

    function startGame() {
        state.screen = 'character-selection';
        render();
    }

    function selectCharacter(charId) {
        state.selectedCharacter = characters.find(c => c.id === charId);
        state.screen = 'game-map';
        render();
    }

    function startQuest(questId) {
        state.currentQuest = quests.find(q => q.id === questId);
        state.screen = 'quest-encounter';
        render();
    }

    function completeQuest() {
        const quest = state.currentQuest;
        state.inventory.push(quest.reward);
        state.questLog.push(quest.id);
        alert(`Quest Completed! You earned: ${quest.reward}`);
        state.currentQuest = null;
        state.screen = 'game-map';
        render();
    }

    function render() {
        content.innerHTML = ''; // Clear content

        if (state.screen === 'start') {
            content.innerHTML = `
                <p>Welcome to an immersive game filled with challenges!</p>
                <button id="start-btn">Start Game</button>
            `;
            document.getElementById('start-btn').addEventListener('click', startGame);

        } else if (state.screen === 'character-selection') {
            const title = document.createElement('h2');
            title.textContent = 'Choose Your Character';
            content.appendChild(title);

            const grid = document.createElement('div');
            grid.className = 'character-grid';

            characters.forEach(char => {
                const card = document.createElement('div');
                card.className = 'character-card';
                card.innerHTML = `
                    <h3>${char.name}</h3>
                    <div class="avatar-placeholder">Avatar</div>
                    <p>${char.description}</p>
                    <button class="select-char-btn" data-id="${char.id}">Select</button>
                `;
                grid.appendChild(card);
            });

            content.appendChild(grid);

            document.querySelectorAll('.select-char-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    selectCharacter(e.target.dataset.id);
                });
            });

        } else if (state.screen === 'game-map') {
            const header = document.createElement('div');
            header.innerHTML = `
                <h2>World Map</h2>
                <div class="status-bar">
                    <p>Player: <strong>${state.selectedCharacter.name}</strong></p>
                    <p>Inventory: ${state.inventory.length > 0 ? state.inventory.join(', ') : 'Empty'}</p>
                </div>
            `;
            content.appendChild(header);

            const mapGrid = document.createElement('div');
            mapGrid.className = 'map-grid';

            quests.forEach(quest => {
                const isCompleted = state.questLog.includes(quest.id);
                const questNode = document.createElement('div');
                questNode.className = `quest-node ${isCompleted ? 'completed' : ''}`;
                questNode.innerHTML = `
                    <h3>${quest.title}</h3>
                    <p>${quest.description}</p>
                    ${isCompleted ? '<p><em>Completed</em></p>' : `<button class="start-quest-btn" data-id="${quest.id}">Start Quest</button>`}
                `;
                mapGrid.appendChild(questNode);
            });

            content.appendChild(mapGrid);

             document.querySelectorAll('.start-quest-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    startQuest(parseInt(e.target.dataset.id));
                });
            });

        } else if (state.screen === 'quest-encounter') {
            content.innerHTML = `
                <h2>${state.currentQuest.title}</h2>
                <p>${state.currentQuest.description}</p>
                <div class="encounter-box">
                    <p>You are facing a challenge...</p>
                    <p>What do you do?</p>
                </div>
                <button id="attack-btn">Attack / Solve</button>
                <button id="flee-btn">Flee</button>
            `;

            document.getElementById('attack-btn').addEventListener('click', () => {
                // Determine success/fail logic here (simplified for MVP)
                completeQuest();
            });

            document.getElementById('flee-btn').addEventListener('click', () => {
                state.currentQuest = null;
                state.screen = 'game-map';
                render();
            });
        }
    }

    render();
});
