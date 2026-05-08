import { Component, Input, OnInit, Output } from '@angular/core';
import { Ipost } from 'src/app/models/post';


@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCrudComponent implements OnInit {
@Input() getPost!:Array<Ipost>
  constructor() { }

  ngOnInit(): void {
    console.log(this.getPost)
  }

}
