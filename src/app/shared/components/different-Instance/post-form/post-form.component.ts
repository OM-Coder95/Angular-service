import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { PostService } from '../../../service/post.service';
import { Ipost } from '../../../models/post';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {

  constructor() { }
  ngOnInit(): void {
  }

  _postService: PostService = new PostService();

  postForm = new FormGroup({
    title: new FormControl('', { nonNullable: true, validators: Validators.required }),
    userId: new FormControl('', { nonNullable: true, validators: Validators.required }),
    body: new FormControl('', { nonNullable: true, validators: Validators.required })
  })

  onPostAdd() {
    if (this.postForm.invalid) {
      return;
    }
    const newPost: Ipost = {
      ...this.postForm.getRawValue(), id: crypto.randomUUID()
    };
    this.postForm.reset();

    this._postService.getPost(newPost);
  }

}
