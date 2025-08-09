  // DOM Elements
        const winsEl = document.getElementById('wins-score');
        const lossesEl = document.getElementById('losses-score');
        const winPercentageEl = document.getElementById('win-percentage');
        const resultMessageEl = document.getElementById('result-message');
        const coinEl = document.getElementById('coin');
        const choiceButtons = document.querySelectorAll('.choice-btn');
        const resetBtn = document.getElementById('reset-btn');

        // Game State
        let wins = 0;
        let losses = 0;
        let totalPlayed = 0;
        let isFlipping = false;

        // Sound Effects using Tone.js
        const flipSound = new Tone.NoiseSynth({
            noise: { type: 'white' },
            envelope: { attack: 0.001, decay: 0.1, sustain: 0 }
        }).toDestination();
        const winSound = new Tone.Synth({ oscillator: { type: 'triangle' } }).toDestination();
        const loseSound = new Tone.Synth({ oscillator: { type: 'square' } }).toDestination();

        // --- Event Listeners ---

        choiceButtons.forEach(button => {
            button.addEventListener('click', () => {
                if (!isFlipping) {
                    playRound(button.dataset.choice);
                }
            });
        });

        resetBtn.addEventListener('click', resetGame);

        // --- Game Logic ---

        /**
         * Plays a single round of the game.
         * @param {string} playerGuess - The player's selection ('heads' or 'tails').
         */
        function playRound(playerGuess) {
            isFlipping = true;
            toggleButtons(false); // Disable buttons
            resultMessageEl.textContent = 'Flipping...';
            resultMessageEl.style.color = '#d1d5db'; // gray-300

            // Start animation and sound
            coinEl.style.transform = 'rotateY(0)'; // Reset previous animation state
            coinEl.classList.add('flipping');
            flipSound.triggerAttackRelease("8n");

            const tossResult = Math.random() < 0.5 ? 'heads' : 'tails';

            // Wait for the animation to complete
            setTimeout(() => {
                coinEl.classList.remove('flipping');
                
                // Set final state of the coin
                if (tossResult === 'tails') {
                    coinEl.style.transform = 'rotateY(180deg)';
                } else {
                    coinEl.style.transform = 'rotateY(0deg)';
                }

                const isWin = playerGuess === tossResult;
                updateStats(isWin);
                displayResult(isWin, playerGuess, tossResult);
                
                isFlipping = false;
                toggleButtons(true); // Re-enable buttons
            }, 1000); // Match animation duration
        }

        /**
         * Updates the game statistics.
         * @param {boolean} isWin - Whether the player won the round.
         */
        function updateStats(isWin) {
            totalPlayed++;
            if (isWin) {
                wins++;
                winSound.triggerAttackRelease("C5", "8n");
            } else {
                losses++;
                loseSound.triggerAttackRelease("C3", "8n");
            }
            updateUI();
        }

        /**
         * Displays the result of the round to the user.
         * @param {boolean} isWin - Whether the player won.
         * @param {string} guess - The player's guess.
         * @param {string} result - The actual coin toss result.
         */
        function displayResult(isWin, guess, result) {
            if (isWin) {
                resultMessageEl.textContent = `You win! It was ${result}.`;
                resultMessageEl.style.color = '#34d399'; // green-400
            } else {
                resultMessageEl.textContent = `You lose! It was ${result}.`;
                resultMessageEl.style.color = '#f87171'; // red-400
            }
        }

        /**
         * Updates all displayed statistics on the screen.
         */
        function updateUI() {
            winsEl.textContent = wins;
            lossesEl.textContent = losses;
            const percentage = totalPlayed > 0 ? Math.round((wins / totalPlayed) * 100) : 0;
            winPercentageEl.textContent = `${percentage}`;
        }

        /**
         * Resets the game to its initial state.
         */
        function resetGame() {
            wins = 0;
            losses = 0;
            totalPlayed = 0;
            updateUI();
            resultMessageEl.textContent = 'Make your guess';
            resultMessageEl.style.color = '#d1d5db'; // gray-300
            coinEl.style.transform = 'rotateY(0)';
            if (isFlipping) {
                coinEl.classList.remove('flipping');
                isFlipping = false;
                toggleButtons(true);
            }
        }

        /**
         * Enables or disables the choice buttons.
         * @param {boolean} enable - True to enable, false to disable.
         */
        function toggleButtons(enable) {
            choiceButtons.forEach(button => button.disabled = !enable);
        }