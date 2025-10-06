import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ParticipantesRoutingModule } from './participantes-routing.module';
import { ParticipantesFormComponent } from './participantes-form/participantes-form.component';


@NgModule({
  declarations: [
    ParticipantesFormComponent
  ],
  imports: [
    CommonModule,
    ParticipantesRoutingModule
  ],
  exports: [
    ParticipantesFormComponent
  ]
})
export class ParticipantesModule { }
