import{Ai as tp,B as Fo,Bt as SI,Dn as ZM,Ei as t9,G as Gt,Ir as lc,Ki as xo,Mt as Qe,Qt as UE,R as F_,Rr as lt$1,Sr as jI,Tr as jn,Ui as we,Vn as be,Vt as SM,Xi as y,Xt as U,Yn as dE,Zn as dl,_ as CM,an as VI,cn as Vn,ei as pE,en as Ue,fn as Wt,i as $o,ji as tt,jr as ko,mt as Mr,na as ym,qn as ce,un as We,ur as gn,vn as Ye,vr as iE,w as DM,wi as sp,yi as sE,zn as bE,zr as m}from"./chunk-CUmSo6gX.js";import{H as Q}from"./main-MKW5KUL5.js";var it=new y(`MAT_OPTION_PARENT_COMPONENT`);var ot=new y(`MatOptgroup`);var Mt=(()=>{class e{label;disabled=!1;_labelId=m(ym).getId(`mat-optgroup-label-`);_inert;constructor(){let t=m(it,{optional:!0});this._inert=t?.inertGroups??!1}static ɵfac=function(i){return new(i||e)};static ɵcmp=(function(){let t=[`*`,[[`mat-option`],[`ng-container`]]];return We({type:e,selectors:[[`mat-optgroup`]],hostAttrs:[1,`mat-mdc-optgroup`],hostVars:3,hostBindings:function(r,o){r&2&&Mr(`role`,o._inert?null:`group`)(`aria-disabled`,o._inert?null:o.disabled.toString())(`aria-labelledby`,o._inert?null:o._labelId)},inputs:{label:`label`,disabled:[2,`disabled`,`disabled`,Ye]},exportAs:[`matOptgroup`],features:[UE([{provide:ot,useExisting:e}])],ngContentSelectors:[`*`,`mat-option, ng-container`],decls:5,vars:4,consts:[[`role`,`presentation`,1,`mat-mdc-optgroup-label`,3,`id`],[1,`mdc-list-item__primary-text`]],template:function(r,o){r&1&&(Vn(t),Gt(0,`span`,0)(1,`span`,1),ZM(2),Ue(3),Wt()(),Ue(4,1)),r&2&&(lt$1(`mdc-list-item--disabled`,o.disabled),dE(`id`,o._labelId),xo(2),sp(``,o.label,` `))},styles:[`.mat-mdc-optgroup {
  color: var(--%NS%mat-optgroup-label-text-color, var(--%NS%mat-sys-on-surface-variant));
  font-family: var(--%NS%mat-optgroup-label-text-font, var(--%NS%mat-sys-title-small-font));
  line-height: var(--%NS%mat-optgroup-label-text-line-height, var(--%NS%mat-sys-title-small-line-height));
  font-size: var(--%NS%mat-optgroup-label-text-size, var(--%NS%mat-sys-title-small-size));
  letter-spacing: var(--%NS%mat-optgroup-label-text-tracking, var(--%NS%mat-sys-title-small-tracking));
  font-weight: var(--%NS%mat-optgroup-label-text-weight, var(--%NS%mat-sys-title-small-weight));
}

.mat-mdc-optgroup-label {
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  min-height: 48px;
  padding: 0 16px;
  outline: none;
}
.mat-mdc-optgroup-label.mdc-list-item--disabled {
  opacity: 0.38;
}
.mat-mdc-optgroup-label .mdc-list-item__primary-text {
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  font-family: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  white-space: normal;
  color: inherit;
}
`],encapsulation:2})})()}return e})();var P=class{source;isUserInput;constructor(c,t=!1){this.source=c,this.isUserInput=t}};var at=(()=>{class e{_element=m(ce);_changeDetectorRef=m(F_);_parent=m(it,{optional:!0});group=m(ot,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue=``;get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=m(ym).getId(`mat-option-`);get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(t){this._disabled.set(t)}_disabled=tt(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new Qe;_text;_stateChanges=new U;constructor(){let t=m(gn);t.load(jI),t.load(dl),this._signalDisableRipple=!!this._parent&&jn(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||``).trim()}select(t=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),t&&this._emitSelectionChangeEvent())}deselect(t=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),t&&this._emitSelectionChangeEvent())}focus(t,i){let m=this._getHostElement();typeof m.focus==`function`&&m.focus(i)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(t){(t.keyCode===13||t.keyCode===32)&&!SI(t)&&(this._selectViaInteraction(),t.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?`-1`:`0`}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let t=this.viewValue;t!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=t)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(t=!1){this.onSelectionChange.emit(new P(this,t))}static ɵfac=function(i){return new(i||e)};static ɵcmp=(function(){let t=[`text`],i=[[[`mat-icon`]],`*`],m=[`mat-icon`,`*`];function r(a,l){if(a&1&&sE(0,`mat-pseudo-checkbox`,1),a&2){let n=DM();iE(`disabled`,n.disabled)(`state`,n.selected?`checked`:`unchecked`)}}function o(a,l){if(a&1&&sE(0,`mat-pseudo-checkbox`,3),a&2){let n=DM();iE(`disabled`,n.disabled)}}function rt(a,l){if(a&1&&(lc(0,`span`,4),ZM(1),tp()),a&2){let n=DM();xo(),sp(`(`,n.group.label,`)`)}}return We({type:e,selectors:[[`mat-option`]],viewQuery:function(l,n){if(l&1&&bE(t,7),l&2){let u;SM(u=CM())&&(n._text=u.first)}},hostAttrs:[`role`,`option`,1,`mat-mdc-option`,`mdc-list-item`],hostVars:11,hostBindings:function(l,n){l&1&&pE(`click`,function(){return n._selectViaInteraction()})(`keydown`,function(st){return n._handleKeydown(st)}),l&2&&(dE(`id`,n.id),Mr(`aria-selected`,n.selected)(`aria-disabled`,n.disabled.toString()),lt$1(`mdc-list-item--selected`,n.selected)(`mat-mdc-option-multiple`,n.multiple)(`mat-mdc-option-active`,n.active)(`mdc-list-item--disabled`,n.disabled))},inputs:{value:`value`,id:`id`,disabled:[2,`disabled`,`disabled`,Ye]},outputs:{onSelectionChange:`onSelectionChange`},exportAs:[`matOption`],ngContentSelectors:m,decls:8,vars:5,consts:[[`text`,``],[`aria-hidden`,`true`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`,`state`],[1,`mdc-list-item__primary-text`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`],[1,`cdk-visually-hidden`],[`aria-hidden`,`true`,`mat-ripple`,``,1,`mat-mdc-option-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`]],template:function(l,n){l&1&&(Vn(i),ko(0,r,1,2,`mat-pseudo-checkbox`,1),Ue(1),lc(2,`span`,2,0),Ue(4,1),tp(),ko(5,o,1,1,`mat-pseudo-checkbox`,3),ko(6,rt,2,1,`span`,4),sE(7,`div`,5)),l&2&&(Fo(n.multiple?0:-1),xo(5),Fo(!n.multiple&&n.selected&&!n.hideSingleSelectionIndicator?5:-1),xo(),Fo(n.group&&n.group._inert?6:-1),xo(),iE(`matRippleTrigger`,n._getHostElement())(`matRippleDisabled`,n.disabled||n.disableRipple))},dependencies:[Q,t9],styles:[`.mat-mdc-option {
  -webkit-user-select: none;
  user-select: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  min-height: 48px;
  padding: 0 16px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  color: var(--%NS%mat-option-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-option-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-option-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-option-label-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-option-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-option-label-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-option:hover:not(.mdc-list-item--disabled) {
  background-color: var(--%NS%mat-option-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-option:focus.mdc-list-item, .mat-mdc-option.mat-mdc-option-active.mdc-list-item {
  background-color: var(--%NS%mat-option-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
  outline: 0;
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) {
  background-color: var(--%NS%mat-option-selected-state-layer-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) .mdc-list-item__primary-text {
  color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option.mdc-list-item {
  align-items: center;
  background: transparent;
}
.mat-mdc-option.mdc-list-item--disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-option.mdc-list-item--disabled .mat-mdc-option-pseudo-checkbox, .mat-mdc-option.mdc-list-item--disabled .mdc-list-item__primary-text, .mat-mdc-option.mdc-list-item--disabled > mat-icon {
  opacity: 0.38;
}
.mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 32px;
}
[dir=rtl] .mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 16px;
  padding-right: 32px;
}
.mat-mdc-option .mat-icon,
.mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-icon,
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 0;
  margin-left: 16px;
}
.mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-left: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-right: 16px;
  margin-left: 0;
}
.mat-mdc-option .mat-mdc-option-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-option .mdc-list-item__primary-text {
  white-space: normal;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  font-family: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  margin-right: auto;
}
[dir=rtl] .mat-mdc-option .mdc-list-item__primary-text {
  margin-right: 0;
  margin-left: auto;
}
@media (forced-colors: active) {
  .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  [dir=rtl] .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-option-multiple {
  --%NS%mat-list-list-item-selected-container-color: var(--%NS%mat-list-list-item-container-color, transparent);
}

.mat-mdc-option-active .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return e})();function wt(e,c,t){if(t.length){let i=c.toArray(),m=t.toArray(),r=0;for(let o=0;o<e+1;o++)i[o].group&&i[o].group===m[r]&&r++;return r}return 0}function Nt(e,c,t,i){return e<t?e:e+c>t+i?Math.max(0,e-i+c):t}var lt=(()=>{class e{static ɵfac=function(i){return new(i||e)};static ɵmod=we({type:e});static ɵinj=be({imports:[$o]})}return e})();var Tt=(()=>{class e{static ɵfac=function(i){return new(i||e)};static ɵmod=we({type:e});static ɵinj=be({imports:[VI,lt,at,$o]})}return e})();export{it as a,at as i,Nt as n,ot as o,Tt as r,wt as s,Mt as t};