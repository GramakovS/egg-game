import Phaser from 'phaser';
import { createButton } from '../lib/ButtonFactory';
import { PRIMARY_COLOR, HOVER_COLOR, LG, MDB, SM } from '../lib/Variables';

export class StartScene extends Phaser.Scene {
  constructor() {
    super('StartScene');
  }

  preload() {
    this.load.image('background', '/src/assets/startScreen.jpg');
  }

  create() {
    const { width, height } = this.cameras.main;

    this.add.image(width / 2, height / 2, 'background');

    this.add
      .text(width / 2, height / 2 - 100, 'Egg Catcher', {
        fontSize: `${LG}px`,
        color: '#ffffff',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);

    createButton(
      this,
      this.cameras.main.width / 2,
      this.cameras.main.height / 2 - 20,
      'Play',
      PRIMARY_COLOR,
      HOVER_COLOR,
      () => this.scene.start('GameScene'),
      MDB,
    );

    createButton(
      this,
      this.cameras.main.width / 2,
      this.cameras.main.height / 2 + 30,
      'About',
      PRIMARY_COLOR,
      HOVER_COLOR,
      () => this.scene.start('AboutScene'),
      36,
    );

    this.add
      .text(width / 2, height / 2 + 75, '(press Enter to start)', {
        fontSize: `${SM}px`,
        color: '#ddddddff',
      })
      .setOrigin(0.5);

    this.input.keyboard!.on('keydown-ENTER', () => {
      this.scene.start('GameScene');
    });
  }
}
