import { Command } from '@oclif/core';

export class Hi extends Command {
  async run(): Promise<void> {
    console.log('hi there!');
  }
}
