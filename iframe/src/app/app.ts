import { Component, signal, AfterViewInit, OnDestroy } from '@angular/core';

type Member = {firstName: string, lastName: string};

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements AfterViewInit, OnDestroy {
  protected readonly title = signal('iframe');
  members: Array<Member> = [];

  private onAddMemberHandler = (event: any) => this.addMember(event)

  addMember(event: any) {
     const data = JSON.parse(event.data);
     this.members.push(data);
  }

  ngAfterViewInit() {
    window.addEventListener("message", this.onAddMemberHandler);
  }

  ngOnDestroy(): void {
    window.removeEventListener("message", this.onAddMemberHandler);
  }

}
