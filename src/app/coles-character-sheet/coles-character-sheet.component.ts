import {Component, computed, Signal, signal, WritableSignal} from '@angular/core';

interface Attribute {
  name: string;
  abbr: string;
  value: WritableSignal<number | null>,
  modifier: Signal<number | null>,
}

@Component({
  selector: 'app-coles-character-sheet',
  standalone: true,
  imports: [],
  templateUrl: './coles-character-sheet.component.html',
  styleUrl: './coles-character-sheet.component.scss'
})
export class ColesCharacterSheetComponent {
  readonly attributes: readonly Attribute[] = [
    {
      name: 'strength',
      abbr: 'str',
      value: signal(null),
      modifier: computed(() => this.calculateModifier(this.attributes[0].value()))
    },
    {
      name: 'dexterity',
      abbr: 'dex',
      value: signal(null),
      modifier: computed(() => this.calculateModifier(this.attributes[1].value()))
    },
    {
      name: 'constitution',
      abbr: 'con',
      value: signal(null),
      modifier: computed(() => this.calculateModifier(this.attributes[2].value()))
    },
    {
      name: 'intelligence',
      abbr: 'int',
      value: signal(null),
      modifier: computed(() => this.calculateModifier(this.attributes[3].value()))
    },
    {
      name: 'wisdom',
      abbr: 'wis',
      value: signal(null),
      modifier: computed(() => this.calculateModifier(this.attributes[4].value()))
    },
    {
      name: 'charisma',
      abbr: 'cha',
      value: signal(null),
      modifier: computed(() => this.calculateModifier(this.attributes[5].value()))
    },
  ];

  readonly skills: readonly {
    name: string,
    attribute: string
    value: Signal<number | null>,
  }[] = [
    {
      name: 'Acrobatics',
      attribute: 'dexterity',
      value: computed(
        () => this.attributes[1].modifier()
      ),
    },
    {
      name: 'Animal Handling',
      attribute: 'wisdom',
      value: computed(
        () => this.attributes[4].modifier()
      ),
    },
    {
      name: 'Arcana',
      attribute: 'intelligence',
      value: computed(
        () => this.attributes[3].modifier()
      ),
    },
    {
      name: 'Athletics',
      attribute: 'strength',
      value: computed(
        () => this.attributes[0].modifier()
      ),
    },
    {
      name: 'Deception',
      attribute: 'charisma',
      value: computed(
        () => this.attributes[5].modifier()
      ),
    },
    {
      name: 'History',
      attribute: 'intelligence',
      value: computed(
        () => this.attributes[3].modifier()
      ),
    },
    {
      name: 'Insight',
      attribute: 'wisdom',
      value: computed(
        () => this.attributes[4].modifier()
      ),
    },
    {
      name: 'Intimidation',
      attribute: 'charisma',
      value: computed(
        () => this.attributes[5].modifier()
      ),
    },
    {
      name: 'Investigation',
      attribute: 'intelligence',
      value: computed(
        () => this.attributes[3].modifier()
      ),
    },
    {
      name: 'Medicine',
      attribute: 'wisdom',
      value: computed(
        () => this.attributes[4].modifier()
      ),
    },
    {
      name: 'Nature',
      attribute: 'intelligence',
      value: computed(
        () => this.attributes[3].modifier()
      ),
    },
    {
      name: 'Perception',
      attribute: 'wisdom',
      value: computed(
        () => this.attributes[4].modifier()
      ),
    },
    {
      name: 'Performance',
      attribute: 'charisma',
      value: computed(
        () => this.attributes[5].modifier()
      ),
    },
    {
      name: 'Persuasion',
      attribute: 'charisma',
      value: computed(
        () => this.attributes[5].modifier()
      ),
    },
    {
      name: 'Religion',
      attribute: 'intelligence',
      value: computed(
        () => this.attributes[3].modifier()
      ),
    },
    {
      name: 'Sleight of Hand',
      attribute: 'dexterity',
      value: computed(
        () => this.attributes[1].modifier()
      ),
    },
    {
      name: 'Stealth',
      attribute: 'dexterity',
      value: computed(
        () => this.attributes[1].modifier()
      ),
    },
    {
      name: 'Survival',
      attribute: 'wisdom',
      value: computed(
        () => this.attributes[4].modifier()
      ),
    },
  ];

  coinTypes = [
    'CP', 'SP', 'EP', 'GP', 'PP'
  ]

  private calculateModifier(attribute: number | null): number | null {
    if (!attribute) {
      return null;
    }
    // return `${positive ? '+' : ''}${mod}`;
    return Math.floor((attribute - 10) / 2);
  }

  updateAttribute(event: Event, attribute: Attribute): void {
    const input = event?.target as HTMLInputElement;
    const value = input?.value
      ? parseInt(input.value, 10)
      : null;
    attribute.value.set(value);
  }
}
