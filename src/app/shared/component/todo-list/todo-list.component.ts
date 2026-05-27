import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../model/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
@Input() gettodos !: Array<Itodo>
@Output() emitremoveid : EventEmitter<string> = new EventEmitter<string>()
@Output() emitedittodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  constructor(private matdialog : MatDialog) { }

  ngOnInit(): void {
  }

  onremove(todoid : string){
    let config = new MatDialogConfig()
    config.width = '300px'
    config.disableClose = true
    config.data = `Are You Sure ? You Remove This Todo With Id ${todoid}`

    let matconfig = this.matdialog.open(GetConfirmationComponent, config)
    matconfig.afterClosed().subscribe(getconfiramtion =>{
      if(getconfiramtion){
        this.emitremoveid.emit(todoid)
      }
    })


  }

  onedit(todo : Itodo){
    this.emitedittodo.emit(todo)
  }


  trackByfunc(index : number , todo : Itodo){
    return todo.todoid
  }

}
