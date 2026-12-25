import { Component, OnInit } from '@angular/core';
import { PostService } from '../../../service/post.service';
import { Ipost } from '../../../models/post';

@Component({
  selector: 'app-three',
  templateUrl: './three.component.html',
  styleUrls: ['./three.component.scss']
})
export class ThreeComponent implements OnInit {


  private postService = new PostService();

  postArr: Array<Ipost> = [];


  constructor() { }

  ngOnInit(): void {
    this.postArr = this.postService.fetchPost();
  }

  onPostRemove(id: string) {
    let getIndex = this.postArr.findIndex(p => p.id === id);
    this.postArr.splice(getIndex, 1)
  }
}
