import Phaser from 'phaser';
import { createButton } from '../lib/ButtonFactory';
import { HOVER_COLOR, MD, MDB, MDS, PRIMARY_COLOR } from '../lib/Variables';

export class GameScene extends Phaser.Scene {
  private player!: Phaser.Physics.Arcade.Sprite;
  private egg!: Phaser.Physics.Arcade.Group;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;

  constructor() {
    super('GameScene');
  }

  private isGameOver = false;
  private cathCount = 0;
  private eggSpeed = 200;
  private scoreText!: Phaser.GameObjects.Text;
  private scoreNumber!: Phaser.GameObjects.Text;
  private restartKey!: Phaser.Input.Keyboard.Key;

  preload() {
    this.load.image('player', '/src/assets/basket.png');
    this.load.image('egg', `/src/assets/egg.png`);
  }

  create() {
    this.isGameOver = false;
    this.cathCount = 0;

    this.player = this.physics.add.sprite(300, 600, 'player');
    this.player.setCollideWorldBounds(true);

    this.cursors = this.input.keyboard!.createCursorKeys();
    this.restartKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.R);

    this.egg = this.physics.add.group();

    this.time.addEvent({
      delay: 5000,
      loop: true,
      callback: () => {
        if (this.isGameOver) return;

        this.eggSpeed += 20;
        console.log(`Egg speed: ${this.eggSpeed}`);
      },
    });

    this.scoreText = this.add.text(10, 10, 'Eggs collected: ', {
      fontSize: `${MDS}px`,
      color: '#ffffffff',
    });

    this.scoreNumber = this.add.text(230, 10, '0', {
      fontSize: `${MDS}px`,
      color: '#ffbb00ff',
    });

    this.physics.add.overlap(
      this.player,
      this.egg,
      (player, enemy) => {
        enemy.destroy();
        this.cathCount++;
        console.log(`Cathed: ${this.cathCount}`);
        this.scoreNumber.setText(`${this.cathCount}`);
      },
      undefined,
      this,
    );
  }

  update() {
    if (this.isGameOver) {
      if (Phaser.Input.Keyboard.JustDown(this.restartKey)) {
        this.restartGame();
      }
      return;
    }

    this.restartKey.reset();

    this.handleMovement();
    this.spawnEnemies();

    (this.egg.getChildren() as Phaser.Physics.Arcade.Sprite[]).forEach((enemy) => {
      if (enemy.x > 600 || enemy.x < 0) {
        enemy.destroy();
      } else if (enemy.y > 600) {
        enemy.destroy();
        this.endGame();
      }
    });
  }

  private handleMovement() {
    const speed = 200;
    this.player.setVelocity(0);

    if (this.cursors.left?.isDown) this.player.setVelocityX(-speed);
    if (this.cursors.right?.isDown) this.player.setVelocityX(speed);
  }
  private spawnEnemies() {
    const enemiesCount = this.egg.countActive(true);
    if (enemiesCount < 1) {
      this.createEnemy();
    }
  }

  private createEnemy() {
    const x = Phaser.Math.Between(10, 590);
    const y = -10;
    const enemy = this.egg.create(x, y, 'egg');

    enemy.setVelocityY(this.eggSpeed);
  }

  private endGame() {
    if (this.isGameOver) return;

    this.isGameOver = true;
    this.player.setVelocity(0);
    this.player.disableBody(true, true);

    this.add.text(170, 270, 'GAME OVER', {
      fontSize: `${MDB}px`,
      color: '#ff0000ff',
      fontStyle: 'bold',
    });

    const restartText = this.add.text(120, 320, 'PRESS R TO RESTART', {
      fontSize: `${MD}px`,
      color: '#ffffffff',
      fontStyle: 'bold',
    });

    createButton(
      this,
      this.cameras.main.width / 2,
      this.cameras.main.height / 2 + 250,
      'TO MENU',
      PRIMARY_COLOR,
      HOVER_COLOR,
      () => this.scene.start('StartScene'),
      MD,
    );

    restartText.setInteractive();
    restartText.on('pointerdown', () => this.restartGame());
  }

  private restartGame() {
    this.restartKey.reset();
    this.scene.restart();
  }
}
