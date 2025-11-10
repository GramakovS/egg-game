import Phaser from 'phaser';

export function createButton(
  scene: Phaser.Scene,
  x: number,
  y: number,
  text: string,
  color: string,
  hoverColor: string,
  callback: () => void,
  fontSize: number = 48,
): Phaser.GameObjects.Text {
  const button = scene.add
    .text(x, y, text, {
      fontSize: `${fontSize}px`,
      color,
      fontStyle: 'bold',
    })
    .setOrigin(0.5)
    .setInteractive();

  button.on('pointerover', () => button.setColor(hoverColor));
  button.on('pointerout', () => button.setColor(color));
  button.on('pointerdown', callback);

  return button;
}
