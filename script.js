// 遊戲數據
let player = {
    x: 0,
    y: 0,
    level: 1,
    exp: 0,
    pokemon: [{ name: '皮卡丘', hp: 100, attack: 20 }]
};

let wildPokemon = [
    { name: '妙蛙種子', hp: 80, attack: 15 },
    { name: '小火龍', hp: 90, attack: 18 },
    { name: '傑尼龜', hp: 85, attack: 16 }
];

let map = [];
let inBattle = false;
let currentEnemy = null;

// 初始化地圖
function initMap() {
    const mapElement = document.getElementById('map');
    mapElement.innerHTML = '';
    for (let y = 0; y < 10; y++) {
        map[y] = [];
        for (let x = 0; x < 10; x++) {
            const tile = document.createElement('div');
            tile.className = 'tile';
            if (Math.random() < 0.3) {
                tile.classList.add('grass');
                map[y][x] = 'grass';
            } else {
                map[y][x] = 'normal';
            }
            mapElement.appendChild(tile);
        }
    }
    updatePlayerPosition();
}

// 更新玩家位置
function updatePlayerPosition() {
    const tiles = document.querySelectorAll('.tile');
    tiles.forEach(tile => tile.classList.remove('player'));
    const playerTile = tiles[player.y * 10 + player.x];
    playerTile.classList.add('player');
    playerTile.textContent = 'P';
}

// 移動玩家
function movePlayer(dx, dy) {
    if (inBattle) return;
    const newX = player.x + dx;
    const newY = player.y + dy;
    if (newX >= 0 && newX < 10 && newY >= 0 && newY < 10) {
        player.x = newX;
        player.y = newY;
        updatePlayerPosition();
        checkForEncounter();
    }
}

// 檢查是否遇到寶可夢
function checkForEncounter() {
    if (map[player.y][player.x] === 'grass' && Math.random() < 0.2) {
        startBattle();
    }
}

// 開始戰鬥
function startBattle() {
    inBattle = true;
    currentEnemy = { ...wildPokemon[Math.floor(Math.random() * wildPokemon.length)] };
    document.getElementById('battle-container').style.display = 'block';
    document.getElementById('map-container').style.display = 'none';
    updateBattleUI();
}

// 更新戰鬥UI
function updateBattleUI() {
    const playerPokemon = player.pokemon[0];
    document.getElementById('player-pokemon-info').textContent = `${playerPokemon.name} HP: ${playerPokemon.hp}`;
    document.getElementById('enemy-pokemon-info').textContent = `${currentEnemy.name} HP: ${currentEnemy.hp}`;
}

// 攻擊
function attack() {
    const playerPokemon = player.pokemon[0];
    currentEnemy.hp -= playerPokemon.attack;
    logBattle(`${playerPokemon.name} 攻擊了 ${currentEnemy.name}，造成 ${playerPokemon.attack} 點傷害！`);
    
    if (currentEnemy.hp <= 0) {
        logBattle(`${currentEnemy.name} 被打敗了！你獲得了經驗值！`);
        player.exp += 10;
        updateStats();
        endBattle();
        return;
    }
    
    // 敵人反擊
    playerPokemon.hp -= currentEnemy.attack;
    logBattle(`${currentEnemy.name} 反擊了 ${playerPokemon.name}，造成 ${currentEnemy.attack} 點傷害！`);
    
    if (playerPokemon.hp <= 0) {
        logBattle(`${playerPokemon.name} 被打敗了！遊戲結束。`);
        // 重置遊戲
        player.pokemon[0].hp = 100;
        endBattle();
        return;
    }
    
    updateBattleUI();
}

// 逃跑
function run() {
    logBattle('你成功逃跑了！');
    endBattle();
}

// 結束戰鬥
function endBattle() {
    inBattle = false;
    document.getElementById('battle-container').style.display = 'none';
    document.getElementById('map-container').style.display = 'block';
    document.getElementById('battle-log').innerHTML = '';
}

// 記錄戰鬥日誌
function logBattle(message) {
    const log = document.getElementById('battle-log');
    log.innerHTML += '<p>' + message + '</p>';
    log.scrollTop = log.scrollHeight;
}

// 更新狀態
function updateStats() {
    document.getElementById('level').textContent = player.level;
    document.getElementById('exp').textContent = player.exp;
    if (player.exp >= player.level * 20) {
        player.level++;
        player.exp = 0;
        logBattle('等級提升！');
    }
    updateInventory();
}

// 更新背包
function updateInventory() {
    const list = document.getElementById('pokemon-list');
    list.innerHTML = '';
    player.pokemon.forEach(p => {
        const li = document.createElement('li');
        li.textContent = `${p.name} (HP: ${p.hp})`;
        list.appendChild(li);
    });
}

// 事件監聽
document.addEventListener('keydown', (e) => {
    switch (e.key) {
        case 'ArrowUp':
            movePlayer(0, -1);
            break;
        case 'ArrowDown':
            movePlayer(0, 1);
            break;
        case 'ArrowLeft':
            movePlayer(-1, 0);
            break;
        case 'ArrowRight':
            movePlayer(1, 0);
            break;
    }
});

document.getElementById('attack-btn').addEventListener('click', attack);
document.getElementById('run-btn').addEventListener('click', run);

// 初始化遊戲
initMap();
updateStats();