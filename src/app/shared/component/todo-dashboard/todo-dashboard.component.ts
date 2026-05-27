import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../model/todo';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {
  todoArr  : Array<Itodo>= [
    {
      todoid: '1',
      title: "Angular",
      completed: false
    },
    {
      todoid: '2',
      title: "Typescript",
      completed: true
    },
    {
      todoid: '3',
      title: "JavaScript ",
      completed: false
    },
    {
      todoid: '4',
      title: "Mongo DB",
      completed: true
    }
  ]

  constructor(private snackbar : SnackbarService) { }
getedittodo !: Itodo
  ngOnInit(): void {
  }

  onaddtodo(todo : Itodo){
    this.todoArr.push(todo)
    this.snackbar.opensnacbar(`The New Todo Item Is ${todo.title} Is Added successsfully !!! `)

  }

  onremovetodo(todoid : string){
    let getindex = this.todoArr.findIndex(s => s .todoid === todoid)
    let removeid = this.todoArr.splice(getindex,1)
    this.snackbar.opensnacbar(`The Todo Is Id ${removeid[0].title} is removed Scccessfully !!`)
  }

  onedit(todo : Itodo){
    this.getedittodo = todo

  }

  onupdatetodo(updatedobj : Itodo){
    let getindex = this.todoArr.findIndex(s => s.todoid === updatedobj.todoid)
    this.todoArr[getindex] = updatedobj
    this.snackbar.opensnacbar(`The Todo With Id ${updatedobj.title} Is Updated successfully !!`)
  }


}
