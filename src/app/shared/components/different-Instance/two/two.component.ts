import { Component, OnInit } from '@angular/core';
import { PostService } from '../../../service/post.service';
import { Ipost } from '../../../models/post';

@Component({
  selector: 'app-two',
  templateUrl: './two.component.html',
  styleUrls: ['./two.component.scss']
})
export class TwoComponent implements OnInit {

  private _postService: PostService = new PostService();
  postArr: Array<Ipost> = [];

  constructor() { }

  ngOnInit(): void {
    this.postArr = this._postService.fetchPost();
  }


  onPostRemove(removeId: string) {
    this._postService.deletePost(removeId);
  }



}
