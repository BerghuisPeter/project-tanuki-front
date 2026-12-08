import { Component, inject, Input, ChangeDetectionStrategy } from '@angular/core';
import { NgOptimizedImage } from "@angular/common";
import { TranslocoService } from "@jsverse/transloco";


@Component({
  selector: 'app-loading',
  templateUrl: './loading.component.html',
  styleUrls: ['./loading.component.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    NgOptimizedImage
  ]
})
export class LoadingComponent {
  private readonly t = inject(TranslocoService);
  @Input() title: string = this.t.translate('common.loading');
  @Input() subTitle: string = this.t.translate('common.loadingSubText');
}
