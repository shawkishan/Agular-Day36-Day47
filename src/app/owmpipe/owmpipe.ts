import { Component } from '@angular/core';
import { CurrencyConvertalPipe } from './currency-convertal-pipe';

@Component({
  selector: 'app-owmpipe',
  imports: [CurrencyConvertalPipe],
  templateUrl: './owmpipe.html',
  styleUrl: './owmpipe.css',
})
export class Owmpipe {
  amount=15

}
