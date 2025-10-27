// ゲームの状態
let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;

// 勝利パターン
const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// 要素の取得
const cells = document.querySelectorAll('.cell');
const statusDisplay = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');

// 初期化
function init() {
    cells.forEach(cell => {
        cell.addEventListener('click', handleCellClick);
    });
    resetBtn.addEventListener('click', resetGame);
}

// セルクリック処理
function handleCellClick(event) {
    const clickedCell = event.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    // すでにマークされているか、ゲームが終了している場合は無視
    if (gameBoard[clickedCellIndex] !== '' || !gameActive) {
        return;
    }

    // セルを更新
    updateCell(clickedCell, clickedCellIndex);
    checkResult();
}

// セルの更新
function updateCell(cell, index) {
    gameBoard[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());
}

// 結果チェック
function checkResult() {
    let roundWon = false;
    let winningCombination = [];

    for (let i = 0; i < winningConditions.length; i++) {
        const condition = winningConditions[i];
        const a = gameBoard[condition[0]];
        const b = gameBoard[condition[1]];
        const c = gameBoard[condition[2]];

        if (a === '' || b === '' || c === '') {
            continue;
        }

        if (a === b && b === c) {
            roundWon = true;
            winningCombination = condition;
            break;
        }
    }

    if (roundWon) {
        statusDisplay.textContent = `プレイヤー ${currentPlayer} の勝ちです！`;
        // 勝利セルをハイライト
        winningCombination.forEach(index => {
            cells[index].classList.add('winning');
        });
        gameActive = false;
        return;
    }

    // 引き分けチェック
    const roundDraw = !gameBoard.includes('');
    if (roundDraw) {
        statusDisplay.textContent = '引き分けです！';
        gameActive = false;
        return;
    }

    // プレイヤー交代
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusDisplay.textContent = `プレイヤー ${currentPlayer} の番です`;
}

// ゲームのリセット
function resetGame() {
    currentPlayer = 'X';
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    statusDisplay.textContent = `プレイヤー ${currentPlayer} の番です`;

    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('x', 'o', 'winning');
    });
}

// ゲーム開始
init();
