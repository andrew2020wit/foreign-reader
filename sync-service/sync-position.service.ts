import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class SyncPositionService {
  public readonly syncUrlLocalStorageKey = 'syncPositionServiceUrl-foreign-reader';
  public readonly syncIsOnStorageKey = 'sync-is-on-foreign-reader';

  public isOn = signal(false);

  private syncPositionServiceUrl = '';

  private readonly httpClient = inject(HttpClient);

  constructor() {
    this.loadFromLocalStorage();
  }

  public getBookPosition(bookId: string, position: number): Observable<{ blockId: number }> {
    return this.httpClient.get<{ blockId: number }>(this.syncPositionServiceUrl + '/api/book/position', {
      params: {
        bookId,
        position,
      },
    });
  }

  private loadFromLocalStorage(): void {
    // The path of the request starts with a slash, so the ones at the end of the address are extra
    const url = (localStorage.getItem(this.syncUrlLocalStorageKey) || '').trim().replace(/\/+$/, '');

    this.syncPositionServiceUrl = url;

    const isOn = !!(localStorage.getItem(this.syncIsOnStorageKey) || '')?.trim();

    // A request to any other address would go to the site of the app
    this.isOn.set(isHttpUrl(url) && isOn);
  }
}

/**
 * Whether the text is an absolute `http(s)` URL. The slashes are required: `new URL()` accepts `https:example.com`,
 * but in `href` it is an address on this site.
 */
function isHttpUrl(text: string): boolean {
  return /^https?:\/\//i.test(text) && URL.canParse(text);
}
