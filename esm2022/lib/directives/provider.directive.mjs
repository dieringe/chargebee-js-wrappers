import { Input, Component } from '@angular/core';
import { validateCbInstance } from '../../utils';
import * as i0 from "@angular/core";
export class Provider {
    cbInstance;
    validated = false;
    constructor() {
        // Set Angular wrapper source for KVL tracking
        window.CbJsSource = 'angular';
    }
    ngOnChanges(changes) {
        if (validateCbInstance(this.cbInstance))
            this.validated = true;
        else {
            this.validated = false;
        }
    }
    /** @nocollapse */ static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "18.2.13", ngImport: i0, type: Provider, deps: [], target: i0.ɵɵFactoryTarget.Component });
    /** @nocollapse */ static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "18.2.13", type: Provider, selector: "[cbProvider]", inputs: { cbInstance: "cbInstance" }, usesOnChanges: true, ngImport: i0, template: `
        <ng-container *ngIf="validated">
            <ng-content>
            </ng-content>
        </ng-container>
    `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "18.2.13", ngImport: i0, type: Provider, decorators: [{
            type: Component,
            args: [{
                    selector: '[cbProvider]',
                    template: `
        <ng-container *ngIf="validated">
            <ng-content>
            </ng-content>
        </ng-container>
    `
                }]
        }], ctorParameters: () => [], propDecorators: { cbInstance: [{
                type: Input
            }] } });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicHJvdmlkZXIuZGlyZWN0aXZlLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvY2hhcmdlYmVlLWpzLWFuZ3VsYXItd3JhcHBlci9zcmMvbGliL2RpcmVjdGl2ZXMvcHJvdmlkZXIuZGlyZWN0aXZlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLE9BQU8sRUFBRSxLQUFLLEVBQUUsU0FBUyxFQUE0SyxNQUFNLGVBQWUsQ0FBQztBQUMzTixPQUFPLEVBQUUsa0JBQWtCLEVBQUUsTUFBTSxhQUFhLENBQUM7O0FBV2pELE1BQU0sT0FBTyxRQUFRO0lBQ1IsVUFBVSxDQUFVO0lBQzdCLFNBQVMsR0FBWSxLQUFLLENBQUM7SUFFM0I7UUFDSSw4Q0FBOEM7UUFDN0MsTUFBYyxDQUFDLFVBQVUsR0FBRyxTQUFTLENBQUM7SUFDM0MsQ0FBQztJQUVELFdBQVcsQ0FBQyxPQUFzQjtRQUM5QixJQUFJLGtCQUFrQixDQUFDLElBQUksQ0FBQyxVQUFVLENBQUM7WUFDbkMsSUFBSSxDQUFDLFNBQVMsR0FBRyxJQUFJLENBQUM7YUFDckIsQ0FBQztZQUNGLElBQUksQ0FBQyxTQUFTLEdBQUcsS0FBSyxDQUFDO1FBQzNCLENBQUM7SUFDTCxDQUFDOzJIQWZRLFFBQVE7K0dBQVIsUUFBUSwrR0FQUDs7Ozs7S0FLVDs7NEZBRVEsUUFBUTtrQkFUcEIsU0FBUzttQkFBQztvQkFDUCxRQUFRLEVBQUUsY0FBYztvQkFDeEIsUUFBUSxFQUFFOzs7OztLQUtUO2lCQUNGO3dEQUVVLFVBQVU7c0JBQWxCLEtBQUsiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBJbnB1dCwgQ29tcG9uZW50LCBPdXRwdXQsIEV2ZW50RW1pdHRlciwgRGlyZWN0aXZlLCBFbGVtZW50UmVmLCBPbkNoYW5nZXMsIFNpbXBsZUNoYW5nZXMsIE9uSW5pdCwgQ29udGVudENoaWxkcmVuLCBSZW5kZXJlcjIsIFZpZXdDaGlsZHJlbiwgUXVlcnlMaXN0LCBDb250ZW50Q2hpbGQsIFRlbXBsYXRlUmVmLCBWaWV3Q2hpbGQgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcbmltcG9ydCB7IHZhbGlkYXRlQ2JJbnN0YW5jZSB9IGZyb20gJy4uLy4uL3V0aWxzJztcblxuQENvbXBvbmVudCh7XG4gICAgc2VsZWN0b3I6ICdbY2JQcm92aWRlcl0nLFxuICAgIHRlbXBsYXRlOiBgXG4gICAgICAgIDxuZy1jb250YWluZXIgKm5nSWY9XCJ2YWxpZGF0ZWRcIj5cbiAgICAgICAgICAgIDxuZy1jb250ZW50PlxuICAgICAgICAgICAgPC9uZy1jb250ZW50PlxuICAgICAgICA8L25nLWNvbnRhaW5lcj5cbiAgICBgXG4gIH0pXG5leHBvcnQgY2xhc3MgUHJvdmlkZXIgaW1wbGVtZW50cyBPbkNoYW5nZXMge1xuICAgIEBJbnB1dCgpIGNiSW5zdGFuY2U/OiBvYmplY3Q7XG4gICAgdmFsaWRhdGVkOiBib29sZWFuID0gZmFsc2U7XG5cbiAgICBjb25zdHJ1Y3RvcigpIHtcbiAgICAgICAgLy8gU2V0IEFuZ3VsYXIgd3JhcHBlciBzb3VyY2UgZm9yIEtWTCB0cmFja2luZ1xuICAgICAgICAod2luZG93IGFzIGFueSkuQ2JKc1NvdXJjZSA9ICdhbmd1bGFyJztcbiAgICB9IFxuXG4gICAgbmdPbkNoYW5nZXMoY2hhbmdlczogU2ltcGxlQ2hhbmdlcykge1xuICAgICAgICBpZiAodmFsaWRhdGVDYkluc3RhbmNlKHRoaXMuY2JJbnN0YW5jZSkpXG4gICAgICAgICAgICB0aGlzLnZhbGlkYXRlZCA9IHRydWU7XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgdGhpcy52YWxpZGF0ZWQgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgIH1cbn0iXX0=