goog.provide('ajax.xml_http_request');
ajax.xml_http_request.ready_state = (function ajax$xml_http_request$ready_state(e){
var G__21345 = e.target.readyState;
var fexpr__21344 = new cljs.core.PersistentArrayMap(null, 5, [(0),new cljs.core.Keyword(null,"not-initialized","not-initialized",-1937378906),(1),new cljs.core.Keyword(null,"connection-established","connection-established",-1403749733),(2),new cljs.core.Keyword(null,"request-received","request-received",2110590540),(3),new cljs.core.Keyword(null,"processing-request","processing-request",-264947221),(4),new cljs.core.Keyword(null,"response-ready","response-ready",245208276)], null);
return (fexpr__21344.cljs$core$IFn$_invoke$arity$1 ? fexpr__21344.cljs$core$IFn$_invoke$arity$1(G__21345) : fexpr__21344.call(null, G__21345));
});
ajax.xml_http_request.append = (function ajax$xml_http_request$append(current,next){
if(cljs.core.truth_(current)){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(current),", ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(next)].join('');
} else {
return next;
}
});
ajax.xml_http_request.process_headers = (function ajax$xml_http_request$process_headers(header_str){
if(cljs.core.truth_(header_str)){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (headers,header_line){
if(cljs.core.truth_(goog.string.isEmptyOrWhitespace(header_line))){
return headers;
} else {
var key_value = goog.string.splitLimit(header_line,": ",(2));
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(headers,(key_value[(0)]),ajax.xml_http_request.append,(key_value[(1)]));
}
}),cljs.core.PersistentArrayMap.EMPTY,header_str.split("\r\n"));
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
});
ajax.xml_http_request.xmlhttprequest = (((typeof goog !== 'undefined') && (typeof goog.global !== 'undefined') && (typeof goog.global.XMLHttpRequest !== 'undefined'))?goog.global.XMLHttpRequest:(((typeof require !== 'undefined'))?(function (){var req = require;
return (req.cljs$core$IFn$_invoke$arity$1 ? req.cljs$core$IFn$_invoke$arity$1("xmlhttprequest") : req.call(null, "xmlhttprequest")).XMLHttpRequest;
})():null));
(ajax.xml_http_request.xmlhttprequest.prototype.ajax$protocols$AjaxImpl$ = cljs.core.PROTOCOL_SENTINEL);

(ajax.xml_http_request.xmlhttprequest.prototype.ajax$protocols$AjaxImpl$_js_ajax_request$arity$3 = (function (this$,p__21364,handler){
var map__21365 = p__21364;
var map__21365__$1 = cljs.core.__destructure_map(map__21365);
var uri = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21365__$1,new cljs.core.Keyword(null,"uri","uri",-774711847));
var method = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21365__$1,new cljs.core.Keyword(null,"method","method",55703592));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21365__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var headers = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21365__$1,new cljs.core.Keyword(null,"headers","headers",-835030129));
var timeout = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__21365__$1,new cljs.core.Keyword(null,"timeout","timeout",-318625318),(0));
var with_credentials = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__21365__$1,new cljs.core.Keyword(null,"with-credentials","with-credentials",-1163127235),false);
var response_format = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21365__$1,new cljs.core.Keyword(null,"response-format","response-format",1664465322));
var this$__$1 = this;
(this$__$1.withCredentials = with_credentials);

(this$__$1.onreadystatechange = (function (p1__21363_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"response-ready","response-ready",245208276),ajax.xml_http_request.ready_state(p1__21363_SHARP_))){
return (handler.cljs$core$IFn$_invoke$arity$1 ? handler.cljs$core$IFn$_invoke$arity$1(this$__$1) : handler.call(null, this$__$1));
} else {
return null;
}
}));

this$__$1.open(method,uri,true);

(this$__$1.timeout = timeout);

var temp__5804__auto___21442 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(response_format);
if(cljs.core.truth_(temp__5804__auto___21442)){
var response_type_21443 = temp__5804__auto___21442;
(this$__$1.responseType = cljs.core.name(response_type_21443));
} else {
}

var seq__21373_21444 = cljs.core.seq(headers);
var chunk__21374_21445 = null;
var count__21375_21446 = (0);
var i__21376_21447 = (0);
while(true){
if((i__21376_21447 < count__21375_21446)){
var vec__21401_21449 = chunk__21374_21445.cljs$core$IIndexed$_nth$arity$2(null, i__21376_21447);
var k_21450 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21401_21449,(0),null);
var v_21451 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21401_21449,(1),null);
this$__$1.setRequestHeader(k_21450,v_21451);


var G__21453 = seq__21373_21444;
var G__21454 = chunk__21374_21445;
var G__21455 = count__21375_21446;
var G__21456 = (i__21376_21447 + (1));
seq__21373_21444 = G__21453;
chunk__21374_21445 = G__21454;
count__21375_21446 = G__21455;
i__21376_21447 = G__21456;
continue;
} else {
var temp__5804__auto___21457 = cljs.core.seq(seq__21373_21444);
if(temp__5804__auto___21457){
var seq__21373_21458__$1 = temp__5804__auto___21457;
if(cljs.core.chunked_seq_QMARK_(seq__21373_21458__$1)){
var c__5525__auto___21460 = cljs.core.chunk_first(seq__21373_21458__$1);
var G__21461 = cljs.core.chunk_rest(seq__21373_21458__$1);
var G__21462 = c__5525__auto___21460;
var G__21463 = cljs.core.count(c__5525__auto___21460);
var G__21464 = (0);
seq__21373_21444 = G__21461;
chunk__21374_21445 = G__21462;
count__21375_21446 = G__21463;
i__21376_21447 = G__21464;
continue;
} else {
var vec__21411_21465 = cljs.core.first(seq__21373_21458__$1);
var k_21466 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21411_21465,(0),null);
var v_21467 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21411_21465,(1),null);
this$__$1.setRequestHeader(k_21466,v_21467);


var G__21468 = cljs.core.next(seq__21373_21458__$1);
var G__21469 = null;
var G__21470 = (0);
var G__21471 = (0);
seq__21373_21444 = G__21468;
chunk__21374_21445 = G__21469;
count__21375_21446 = G__21470;
i__21376_21447 = G__21471;
continue;
}
} else {
}
}
break;
}

this$__$1.send((function (){var or__5002__auto__ = body;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})());

return this$__$1;
}));

(ajax.xml_http_request.xmlhttprequest.prototype.ajax$protocols$AjaxRequest$ = cljs.core.PROTOCOL_SENTINEL);

(ajax.xml_http_request.xmlhttprequest.prototype.ajax$protocols$AjaxRequest$_abort$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1.abort();
}));

(ajax.xml_http_request.xmlhttprequest.prototype.ajax$protocols$AjaxResponse$ = cljs.core.PROTOCOL_SENTINEL);

(ajax.xml_http_request.xmlhttprequest.prototype.ajax$protocols$AjaxResponse$_body$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1.response;
}));

(ajax.xml_http_request.xmlhttprequest.prototype.ajax$protocols$AjaxResponse$_status$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1.status;
}));

(ajax.xml_http_request.xmlhttprequest.prototype.ajax$protocols$AjaxResponse$_status_text$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1.statusText;
}));

(ajax.xml_http_request.xmlhttprequest.prototype.ajax$protocols$AjaxResponse$_get_all_headers$arity$1 = (function (this$){
var this$__$1 = this;
return ajax.xml_http_request.process_headers(this$__$1.getAllResponseHeaders());
}));

(ajax.xml_http_request.xmlhttprequest.prototype.ajax$protocols$AjaxResponse$_get_response_header$arity$2 = (function (this$,header){
var this$__$1 = this;
return this$__$1.getResponseHeader(header);
}));

(ajax.xml_http_request.xmlhttprequest.prototype.ajax$protocols$AjaxResponse$_was_aborted$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((0),this$__$1.readyState);
}));

//# sourceMappingURL=ajax.xml_http_request.js.map
