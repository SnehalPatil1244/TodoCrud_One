import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../../model/todo';
import { UuidService } from '../../services/uuid.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit ,OnChanges {
isInEditMode : boolean = false
@ViewChild('TodoForm') TodoForm !: NgForm
@Input() geteditdata !: Itodo
@Output() emitnewtodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()
@Output() emitupdatetodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  constructor(private uuid : UuidService) { }


  ngOnChanges(changes: SimpleChanges): void {
    if(!!changes['geteditdata'].currentValue){
      this.TodoForm.form.patchValue(this.geteditdata)
      this.isInEditMode = true

    }
   
  }

  ngOnInit(): void {
  }

  onsubmit(){
    if(this.TodoForm.valid){
      let todo : Itodo = {
        ...this.TodoForm.value, todoid : this.uuid.uuid()
      }

      this.TodoForm.reset()
      this.emitnewtodo.emit(todo)
      console.log(todo);
      
    }
  }

  onUpdate(){
    if(this.TodoForm.valid){
      let updatedobj : Itodo ={
        ...this.TodoForm.value, todoid : this.geteditdata.todoid
      }
      this.TodoForm.reset()
      this.isInEditMode = false
      this.emitupdatetodo.emit(updatedobj)
    }

  }

  

}
