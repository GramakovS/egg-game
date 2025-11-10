import Phaser from 'phaser';
import { createButton } from '../lib/ButtonFactory';
import { PRIMARY_COLOR, HOVER_COLOR, LG, MDB, SM, MDS } from '../lib/Variables';

export class AboutScene extends Phaser.Scene {
  constructor() {
    super('AboutScene');
  }

  preload() {
    this.load.image('background', '/src/assets/startScreen.jpg');
  }

  create() {
    this.add.image(300, 300, 'background');

    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;

    this.add.text(centerX - 200, centerY - 300, 'Egg Catcher', {
      fontSize: `${LG}px`,
      color: '#ffffff',
      fontStyle: 'bold',
    });

    this.add.text(centerX - 190, centerY - 140, 'Catch eggs - enjoy - repeat :)', {
      fontSize: `${MDS}px`,
      color: '#ffffffff',
      fontStyle: 'bold',
    });

    this.add.text(centerX - 100, centerY - 40, 'Movement:', {
      fontSize: `${MDB}px`,
      color: PRIMARY_COLOR,
      fontStyle: 'bold',
    });

    this.add.text(centerX - 60, centerY - 20, '← →', {
      fontSize: `${LG}px`,
      color: PRIMARY_COLOR,
      fontStyle: 'bold',
    });

    createButton(
      this,
      this.cameras.main.width / 2,
      this.cameras.main.height / 2 + 200,
      'Back',
      PRIMARY_COLOR,
      HOVER_COLOR,
      () => this.scene.start('StartScene'),
      MDB,
    );

    this.add.text(centerX - 60, centerY + 40, '(arrow left & arrow right)', {
      fontSize: `${SM}px'`,
      color: '#ddddddff',
    });

    this.input.keyboard!.on('keydown-ENTER', () => {
      this.scene.start('StartScene');
    });
  }
}
