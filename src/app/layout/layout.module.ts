import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LayoutRoutingModule } from './layout-routing.module';
import {NgZorroAntdModule, NzLayoutModule} from 'ng-zorro-antd';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    LayoutRoutingModule,
    NzLayoutModule,
    NgZorroAntdModule,
  ],
  exports:[]
})
export class LayoutModule { }
