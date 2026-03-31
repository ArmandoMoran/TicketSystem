goog.provide('ticket_system.api');
ticket_system.api.auth_header = (function ticket_system$api$auth_header(db){
var temp__5804__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"token","token",-1211463215)], null));
if(cljs.core.truth_(temp__5804__auto__)){
var token = temp__5804__auto__;
return new cljs.core.PersistentArrayMap(null, 1, ["Authorization",["Bearer ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(token)].join('')], null);
} else {
return null;
}
});
ticket_system.api.api_url = (function ticket_system$api$api_url(path){
return [ticket_system.config.api_base,cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)].join('');
});
re_frame.core.reg_fx(new cljs.core.Keyword(null,"http","http",382524695),(function (p__23183){
var map__23189 = p__23183;
var map__23189__$1 = cljs.core.__destructure_map(map__23189);
var method = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23189__$1,new cljs.core.Keyword(null,"method","method",55703592));
var url = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23189__$1,new cljs.core.Keyword(null,"url","url",276297046));
var body = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23189__$1,new cljs.core.Keyword(null,"body","body",-2049205669));
var on_success = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23189__$1,new cljs.core.Keyword(null,"on-success","on-success",1786904109));
var on_failure = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23189__$1,new cljs.core.Keyword(null,"on-failure","on-failure",842888245));
var token = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23189__$1,new cljs.core.Keyword(null,"token","token",-1211463215));
var opts = (function (){var G__23201 = new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"uri","uri",-774711847),url,new cljs.core.Keyword(null,"response-format","response-format",1664465322),ajax.core.json_response_format(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"keywords?","keywords?",764949733),true], null)),new cljs.core.Keyword(null,"on-success","on-success",1786904109),on_success,new cljs.core.Keyword(null,"on-failure","on-failure",842888245),on_failure], null);
var G__23201__$1 = (cljs.core.truth_((function (){var fexpr__23203 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"patch","patch",380775109),null,new cljs.core.Keyword(null,"post","post",269697687),null,new cljs.core.Keyword(null,"put","put",1299772570),null], null), null);
return (fexpr__23203.cljs$core$IFn$_invoke$arity$1 ? fexpr__23203.cljs$core$IFn$_invoke$arity$1(method) : fexpr__23203.call(null, method));
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__23201,new cljs.core.Keyword(null,"format","format",-1306924766),ajax.core.json_request_format()):G__23201);
var G__23201__$2 = (cljs.core.truth_(body)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__23201__$1,new cljs.core.Keyword(null,"params","params",710516235),body):G__23201__$1);
if(cljs.core.truth_(token)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__23201__$2,new cljs.core.Keyword(null,"headers","headers",-835030129),new cljs.core.PersistentArrayMap(null, 1, ["Authorization",["Bearer ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(token)].join('')], null));
} else {
return G__23201__$2;
}
})();
var G__23216 = method;
var G__23216__$1 = (((G__23216 instanceof cljs.core.Keyword))?G__23216.fqn:null);
switch (G__23216__$1) {
case "get":
return ajax.core.GET.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"uri","uri",-774711847).cljs$core$IFn$_invoke$arity$1(opts),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([opts], 0));

break;
case "post":
return ajax.core.POST.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"uri","uri",-774711847).cljs$core$IFn$_invoke$arity$1(opts),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([opts], 0));

break;
case "put":
return ajax.core.PUT.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"uri","uri",-774711847).cljs$core$IFn$_invoke$arity$1(opts),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([opts], 0));

break;
case "patch":
return ajax.core.PATCH.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"uri","uri",-774711847).cljs$core$IFn$_invoke$arity$1(opts),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([opts], 0));

break;
case "delete":
return ajax.core.DELETE.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"uri","uri",-774711847).cljs$core$IFn$_invoke$arity$1(opts),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([opts], 0));

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__23216__$1)].join('')));

}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("auth","login","auth/login",49867479),(function (p__23223,p__23224){
var map__23225 = p__23223;
var map__23225__$1 = cljs.core.__destructure_map(map__23225);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23225__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23226 = p__23224;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23226,(0),null);
var map__23229 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23226,(1),null);
var map__23229__$1 = cljs.core.__destructure_map(map__23229);
var email = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23229__$1,new cljs.core.Keyword(null,"email","email",1415816706));
var password = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23229__$1,new cljs.core.Keyword(null,"password","password",417022471));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),true),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"error","error",-978969032)], null),null),new cljs.core.Keyword(null,"http","http",382524695),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"method","method",55703592),new cljs.core.Keyword(null,"post","post",269697687),new cljs.core.Keyword(null,"url","url",276297046),ticket_system.api.api_url("/api/v1/auth/login"),new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"email","email",1415816706),email,new cljs.core.Keyword(null,"password","password",417022471),password], null),new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("auth","login-success","auth/login-success",1084148089)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("auth","login-failure","auth/login-failure",1292480461)], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("auth","login-success","auth/login-success",1084148089),(function (p__23233,p__23234){
var map__23235 = p__23233;
var map__23235__$1 = cljs.core.__destructure_map(map__23235);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23235__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23236 = p__23234;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23236,(0),null);
var response = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23236,(1),null);
var data = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(response);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"token","token",-1211463215)], null),new cljs.core.Keyword(null,"token","token",-1211463215).cljs$core$IFn$_invoke$arity$1(data)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"refresh-token","refresh-token",-1032003584)], null),new cljs.core.Keyword(null,"refresh-token","refresh-token",-1032003584).cljs$core$IFn$_invoke$arity$1(data)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"user","user",1532431356)], null),new cljs.core.Keyword(null,"user","user",1532431356).cljs$core$IFn$_invoke$arity$1(data)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),false),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"error","error",-978969032)], null),null),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"navigate","navigate",657596805),new cljs.core.Keyword(null,"dashboard","dashboard",-631747508)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("local-storage","set","local-storage/set",1752270823),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),"auth",new cljs.core.Keyword(null,"value","value",305978217),data], null)], null)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("auth","login-failure","auth/login-failure",1292480461),(function (db,p__23239){
var vec__23240 = p__23239;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23240,(0),null);
var response = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23240,(1),null);
return cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),false),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"error","error",-978969032)], null),(function (){var or__5002__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(response,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"response","response",-1068424192),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"message","message",-406056002)], null));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "Login failed";
}
})());
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("auth","logout","auth/logout",1413182625),(function (p__23248,_){
var map__23249 = p__23248;
var map__23249__$1 = cljs.core.__destructure_map(map__23249);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23249__$1,new cljs.core.Keyword(null,"db","db",993250759));
var token = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"token","token",-1211463215)], null));
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"token","token",-1211463215)], null),null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"refresh-token","refresh-token",-1032003584)], null),null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"user","user",1532431356)], null),null),new cljs.core.Keyword(null,"fx","fx",-1237829572),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"navigate","navigate",657596805),new cljs.core.Keyword(null,"login","login",55217519)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("local-storage","remove","local-storage/remove",1148323273),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),"auth"], null)], null)], null),new cljs.core.Keyword(null,"http","http",382524695),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"method","method",55703592),new cljs.core.Keyword(null,"post","post",269697687),new cljs.core.Keyword(null,"url","url",276297046),ticket_system.api.api_url("/api/v1/auth/logout"),new cljs.core.Keyword(null,"token","token",-1211463215),token,new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"noop","noop",-673731258)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"noop","noop",-673731258)], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("auth","restore","auth/restore",264248480),(function (p__23253,p__23254){
var map__23255 = p__23253;
var map__23255__$1 = cljs.core.__destructure_map(map__23255);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23255__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23256 = p__23254;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23256,(0),null);
var auth_data = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23256,(1),null);
if(cljs.core.truth_(auth_data)){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"token","token",-1211463215)], null),new cljs.core.Keyword(null,"token","token",-1211463215).cljs$core$IFn$_invoke$arity$1(auth_data)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"refresh-token","refresh-token",-1032003584)], null),new cljs.core.Keyword(null,"refresh-token","refresh-token",-1032003584).cljs$core$IFn$_invoke$arity$1(auth_data)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"user","user",1532431356)], null),new cljs.core.Keyword(null,"user","user",1532431356).cljs$core$IFn$_invoke$arity$1(auth_data)),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"navigate","navigate",657596805),new cljs.core.Keyword(null,"dashboard","dashboard",-631747508)], null)], null);
} else {
return null;
}
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"noop","noop",-673731258),(function (db,_){
return db;
}));
re_frame.core.reg_fx(new cljs.core.Keyword("local-storage","set","local-storage/set",1752270823),(function (p__23260){
var map__23261 = p__23260;
var map__23261__$1 = cljs.core.__destructure_map(map__23261);
var key = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23261__$1,new cljs.core.Keyword(null,"key","key",-1516042587));
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23261__$1,new cljs.core.Keyword(null,"value","value",305978217));
return localStorage.setItem(key,JSON.stringify(cljs.core.clj__GT_js(value)));
}));
re_frame.core.reg_fx(new cljs.core.Keyword("local-storage","remove","local-storage/remove",1148323273),(function (p__23263){
var map__23264 = p__23263;
var map__23264__$1 = cljs.core.__destructure_map(map__23264);
var key = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23264__$1,new cljs.core.Keyword(null,"key","key",-1516042587));
return localStorage.removeItem(key);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("dashboard","fetch","dashboard/fetch",36514704),(function (p__23267,_){
var map__23268 = p__23267;
var map__23268__$1 = cljs.core.__destructure_map(map__23268);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23268__$1,new cljs.core.Keyword(null,"db","db",993250759));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dashboard","dashboard",-631747508),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),true),new cljs.core.Keyword(null,"http","http",382524695),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"method","method",55703592),new cljs.core.Keyword(null,"get","get",1683182755),new cljs.core.Keyword(null,"url","url",276297046),ticket_system.api.api_url("/api/v1/dashboard"),new cljs.core.Keyword(null,"token","token",-1211463215),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"token","token",-1211463215)], null)),new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("dashboard","fetch-success","dashboard/fetch-success",910836251)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("dashboard","fetch-failure","dashboard/fetch-failure",-1145925109)], null)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("dashboard","fetch-success","dashboard/fetch-success",910836251),(function (db,p__23270){
var vec__23271 = p__23270;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23271,(0),null);
var response = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23271,(1),null);
return cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dashboard","dashboard",-631747508),new cljs.core.Keyword(null,"data","data",-232669377)], null),new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(response)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dashboard","dashboard",-631747508),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),false);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("dashboard","fetch-failure","dashboard/fetch-failure",-1145925109),(function (db,p__23276){
var vec__23278 = p__23276;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23278,(0),null);
var response = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23278,(1),null);
return cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dashboard","dashboard",-631747508),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),false),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dashboard","dashboard",-631747508),new cljs.core.Keyword(null,"error","error",-978969032)], null),"Failed to load dashboard");
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("tickets","fetch","tickets/fetch",245835555),(function (p__23282,_){
var map__23283 = p__23282;
var map__23283__$1 = cljs.core.__destructure_map(map__23283);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23283__$1,new cljs.core.Keyword(null,"db","db",993250759));
var filters = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tickets","tickets",-2077135171),new cljs.core.Keyword(null,"filters","filters",974726919)], null));
var meta = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tickets","tickets",-2077135171),new cljs.core.Keyword(null,"meta","meta",1499536964)], null));
var params = (function (){var G__23285 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"page","page",849072397),new cljs.core.Keyword(null,"page","page",849072397).cljs$core$IFn$_invoke$arity$1(meta),new cljs.core.Keyword(null,"per-page","per-page",-54905429),new cljs.core.Keyword(null,"per-page","per-page",-54905429).cljs$core$IFn$_invoke$arity$1(meta)], null);
var G__23285__$1 = (cljs.core.truth_(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(filters))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__23285,new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(filters)):G__23285);
var G__23285__$2 = (cljs.core.truth_(new cljs.core.Keyword(null,"priority","priority",1431093715).cljs$core$IFn$_invoke$arity$1(filters))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__23285__$1,new cljs.core.Keyword(null,"priority","priority",1431093715),new cljs.core.Keyword(null,"priority","priority",1431093715).cljs$core$IFn$_invoke$arity$1(filters)):G__23285__$1);
var G__23285__$3 = (cljs.core.truth_(new cljs.core.Keyword(null,"assigned-to","assigned-to",29804107).cljs$core$IFn$_invoke$arity$1(filters))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__23285__$2,new cljs.core.Keyword(null,"assigned-to","assigned-to",29804107),new cljs.core.Keyword(null,"assigned-to","assigned-to",29804107).cljs$core$IFn$_invoke$arity$1(filters)):G__23285__$2);
var G__23285__$4 = (cljs.core.truth_(new cljs.core.Keyword(null,"search","search",1564939822).cljs$core$IFn$_invoke$arity$1(filters))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__23285__$3,new cljs.core.Keyword(null,"search","search",1564939822),new cljs.core.Keyword(null,"search","search",1564939822).cljs$core$IFn$_invoke$arity$1(filters)):G__23285__$3);
var G__23285__$5 = (cljs.core.truth_(new cljs.core.Keyword(null,"sort-by","sort-by",-322599303).cljs$core$IFn$_invoke$arity$1(filters))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__23285__$4,new cljs.core.Keyword(null,"sort-by","sort-by",-322599303),new cljs.core.Keyword(null,"sort-by","sort-by",-322599303).cljs$core$IFn$_invoke$arity$1(filters)):G__23285__$4);
if(cljs.core.truth_(new cljs.core.Keyword(null,"unassigned","unassigned",-1438879244).cljs$core$IFn$_invoke$arity$1(filters))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__23285__$5,new cljs.core.Keyword(null,"unassigned","unassigned",-1438879244),"true");
} else {
return G__23285__$5;
}
})();
var query_str = clojure.string.join.cljs$core$IFn$_invoke$arity$2("&",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__23289){
var vec__23291 = p__23289;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23291,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23291,(1),null);
return [cljs.core.name(k),"=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(encodeURIComponent(v))].join('');
}),params));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tickets","tickets",-2077135171),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),true),new cljs.core.Keyword(null,"http","http",382524695),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"method","method",55703592),new cljs.core.Keyword(null,"get","get",1683182755),new cljs.core.Keyword(null,"url","url",276297046),[ticket_system.api.api_url("/api/v1/tickets"),"?",query_str].join(''),new cljs.core.Keyword(null,"token","token",-1211463215),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"token","token",-1211463215)], null)),new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("tickets","fetch-success","tickets/fetch-success",1307328074)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("tickets","fetch-failure","tickets/fetch-failure",-1420925510)], null)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("tickets","fetch-success","tickets/fetch-success",1307328074),(function (db,p__23296){
var vec__23297 = p__23296;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23297,(0),null);
var response = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23297,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tickets","tickets",-2077135171),new cljs.core.Keyword(null,"items","items",1031954938)], null),new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(response)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tickets","tickets",-2077135171),new cljs.core.Keyword(null,"meta","meta",1499536964)], null),new cljs.core.Keyword(null,"meta","meta",1499536964).cljs$core$IFn$_invoke$arity$1(response)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tickets","tickets",-2077135171),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),false),new cljs.core.Keyword(null,"selected-tickets","selected-tickets",1820700483),cljs.core.PersistentHashSet.EMPTY);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("tickets","fetch-failure","tickets/fetch-failure",-1420925510),(function (db,_){
return cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tickets","tickets",-2077135171),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),false),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tickets","tickets",-2077135171),new cljs.core.Keyword(null,"error","error",-978969032)], null),"Failed to load tickets");
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("tickets","set-filter","tickets/set-filter",1274075903),(function (p__23304,p__23305){
var map__23306 = p__23304;
var map__23306__$1 = cljs.core.__destructure_map(map__23306);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23306__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23307 = p__23305;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23307,(0),null);
var key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23307,(1),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23307,(2),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tickets","tickets",-2077135171),new cljs.core.Keyword(null,"filters","filters",974726919),key], null),value),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tickets","tickets",-2077135171),new cljs.core.Keyword(null,"meta","meta",1499536964),new cljs.core.Keyword(null,"page","page",849072397)], null),(1)),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("tickets","fetch","tickets/fetch",245835555)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("tickets","set-page","tickets/set-page",-649094317),(function (p__23322,p__23323){
var map__23324 = p__23322;
var map__23324__$1 = cljs.core.__destructure_map(map__23324);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23324__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23325 = p__23323;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23325,(0),null);
var page = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23325,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tickets","tickets",-2077135171),new cljs.core.Keyword(null,"meta","meta",1499536964),new cljs.core.Keyword(null,"page","page",849072397)], null),page),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("tickets","fetch","tickets/fetch",245835555)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("ticket","fetch","ticket/fetch",-1148605688),(function (p__23335,p__23336){
var map__23341 = p__23335;
var map__23341__$1 = cljs.core.__destructure_map(map__23341);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23341__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23342 = p__23336;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23342,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23342,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"current-ticket","current-ticket",-1789027729),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),true),new cljs.core.Keyword(null,"http","http",382524695),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"method","method",55703592),new cljs.core.Keyword(null,"get","get",1683182755),new cljs.core.Keyword(null,"url","url",276297046),ticket_system.api.api_url(["/api/v1/tickets/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(id)].join('')),new cljs.core.Keyword(null,"token","token",-1211463215),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"token","token",-1211463215)], null)),new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("ticket","fetch-success","ticket/fetch-success",816759459)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("ticket","fetch-failure","ticket/fetch-failure",-1307503981)], null)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("ticket","fetch-success","ticket/fetch-success",816759459),(function (db,p__23345){
var vec__23346 = p__23345;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23346,(0),null);
var response = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23346,(1),null);
return cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"current-ticket","current-ticket",-1789027729),new cljs.core.Keyword(null,"data","data",-232669377)], null),new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(response)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"current-ticket","current-ticket",-1789027729),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),false);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("ticket","fetch-failure","ticket/fetch-failure",-1307503981),(function (db,_){
return cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"current-ticket","current-ticket",-1789027729),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),false),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"current-ticket","current-ticket",-1789027729),new cljs.core.Keyword(null,"error","error",-978969032)], null),"Failed to load ticket");
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("ticket","create","ticket/create",-955904644),(function (p__23351,p__23352){
var map__23355 = p__23351;
var map__23355__$1 = cljs.core.__destructure_map(map__23355);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23355__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23356 = p__23352;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23356,(0),null);
var data = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23356,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ticket-form","ticket-form",-99332967),new cljs.core.Keyword(null,"submitting?","submitting?",1281507942)], null),true),new cljs.core.Keyword(null,"http","http",382524695),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"method","method",55703592),new cljs.core.Keyword(null,"post","post",269697687),new cljs.core.Keyword(null,"url","url",276297046),ticket_system.api.api_url("/api/v1/tickets"),new cljs.core.Keyword(null,"body","body",-2049205669),data,new cljs.core.Keyword(null,"token","token",-1211463215),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"token","token",-1211463215)], null)),new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("ticket","create-success","ticket/create-success",1970256597)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("ticket","save-failure","ticket/save-failure",-1572814620)], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("ticket","create-success","ticket/create-success",1970256597),(function (p__23370,p__23371){
var map__23375 = p__23370;
var map__23375__$1 = cljs.core.__destructure_map(map__23375);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23375__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23376 = p__23371;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23376,(0),null);
var response = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23376,(1),null);
var ticket_id = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(response,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.Keyword(null,"id","id",-1388402092)], null));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ticket-form","ticket-form",-99332967),new cljs.core.Keyword(null,"submitting?","submitting?",1281507942)], null),false),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ticket-form","ticket-form",-99332967),new cljs.core.Keyword(null,"data","data",-232669377)], null),cljs.core.PersistentArrayMap.EMPTY),new cljs.core.Keyword(null,"notification","notification",-222338233),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"success","success",1890645906),new cljs.core.Keyword(null,"message","message",-406056002),"Ticket created successfully"], null)),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"navigate","navigate",657596805),new cljs.core.Keyword(null,"ticket-detail","ticket-detail",-2004885600),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"id","id",-1388402092),ticket_id], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("ticket","update","ticket/update",1916390872),(function (p__23383,p__23384){
var map__23385 = p__23383;
var map__23385__$1 = cljs.core.__destructure_map(map__23385);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23385__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23386 = p__23384;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23386,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23386,(1),null);
var data = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23386,(2),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ticket-form","ticket-form",-99332967),new cljs.core.Keyword(null,"submitting?","submitting?",1281507942)], null),true),new cljs.core.Keyword(null,"http","http",382524695),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"method","method",55703592),new cljs.core.Keyword(null,"put","put",1299772570),new cljs.core.Keyword(null,"url","url",276297046),ticket_system.api.api_url(["/api/v1/tickets/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(id)].join('')),new cljs.core.Keyword(null,"body","body",-2049205669),data,new cljs.core.Keyword(null,"token","token",-1211463215),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"token","token",-1211463215)], null)),new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("ticket","update-success","ticket/update-success",-992565883)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("ticket","save-failure","ticket/save-failure",-1572814620)], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("ticket","update-success","ticket/update-success",-992565883),(function (p__23393,p__23394){
var map__23395 = p__23393;
var map__23395__$1 = cljs.core.__destructure_map(map__23395);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23395__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23396 = p__23394;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23396,(0),null);
var response = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23396,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ticket-form","ticket-form",-99332967),new cljs.core.Keyword(null,"submitting?","submitting?",1281507942)], null),false),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"current-ticket","current-ticket",-1789027729),new cljs.core.Keyword(null,"data","data",-232669377)], null),new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(response)),new cljs.core.Keyword(null,"notification","notification",-222338233),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"success","success",1890645906),new cljs.core.Keyword(null,"message","message",-406056002),"Ticket updated"], null)),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("ticket","fetch","ticket/fetch",-1148605688),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(response,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.Keyword(null,"id","id",-1388402092)], null))], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("ticket","save-failure","ticket/save-failure",-1572814620),(function (db,p__23401){
var vec__23402 = p__23401;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23402,(0),null);
var response = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23402,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ticket-form","ticket-form",-99332967),new cljs.core.Keyword(null,"submitting?","submitting?",1281507942)], null),false),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ticket-form","ticket-form",-99332967),new cljs.core.Keyword(null,"errors","errors",-908790718)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"general","general",380803686),(function (){var or__5002__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(response,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"response","response",-1068424192),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"message","message",-406056002)], null));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "Save failed";
}
})()], null)),new cljs.core.Keyword(null,"notification","notification",-222338233),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"message","message",-406056002),"Failed to save ticket"], null));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("tickets","toggle-select","tickets/toggle-select",-404302854),(function (db,p__23406){
var vec__23411 = p__23406;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23411,(0),null);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23411,(1),null);
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"selected-tickets","selected-tickets",1820700483),(function (s){
if(cljs.core.contains_QMARK_(s,id)){
return cljs.core.disj.cljs$core$IFn$_invoke$arity$2(s,id);
} else {
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(s,id);
}
}));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("tickets","select-all","tickets/select-all",1581948519),(function (db,_){
var ids = cljs.core.set(cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"id","id",-1388402092),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tickets","tickets",-2077135171),new cljs.core.Keyword(null,"items","items",1031954938)], null))));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"selected-tickets","selected-tickets",1820700483),ids);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("tickets","deselect-all","tickets/deselect-all",739352995),(function (db,_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"selected-tickets","selected-tickets",1820700483),cljs.core.PersistentHashSet.EMPTY);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("tickets","bulk-action","tickets/bulk-action",1109675638),(function (p__23414,p__23415){
var map__23416 = p__23414;
var map__23416__$1 = cljs.core.__destructure_map(map__23416);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23416__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23417 = p__23415;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23417,(0),null);
var action = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23417,(1),null);
var extra = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23417,(2),null);
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"http","http",382524695),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"method","method",55703592),new cljs.core.Keyword(null,"post","post",269697687),new cljs.core.Keyword(null,"url","url",276297046),ticket_system.api.api_url("/api/v1/tickets/bulk"),new cljs.core.Keyword(null,"body","body",-2049205669),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"action","action",-811238024),action,new cljs.core.Keyword(null,"ticket-ids","ticket-ids",727630546),cljs.core.vec(new cljs.core.Keyword(null,"selected-tickets","selected-tickets",1820700483).cljs$core$IFn$_invoke$arity$1(db))], null),extra], 0)),new cljs.core.Keyword(null,"token","token",-1211463215),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"token","token",-1211463215)], null)),new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("tickets","bulk-success","tickets/bulk-success",39302154)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("tickets","bulk-failure","tickets/bulk-failure",-403228009)], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("tickets","bulk-success","tickets/bulk-success",39302154),(function (p__23421,_){
var map__23422 = p__23421;
var map__23422__$1 = cljs.core.__destructure_map(map__23422);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23422__$1,new cljs.core.Keyword(null,"db","db",993250759));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"selected-tickets","selected-tickets",1820700483),cljs.core.PersistentHashSet.EMPTY),new cljs.core.Keyword(null,"notification","notification",-222338233),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"success","success",1890645906),new cljs.core.Keyword(null,"message","message",-406056002),"Bulk action completed"], null)),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("tickets","fetch","tickets/fetch",245835555)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("tickets","bulk-failure","tickets/bulk-failure",-403228009),(function (db,_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"notification","notification",-222338233),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"message","message",-406056002),"Bulk action failed"], null));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("comments","fetch","comments/fetch",-1415954896),(function (p__23425,p__23426){
var map__23428 = p__23425;
var map__23428__$1 = cljs.core.__destructure_map(map__23428);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23428__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23429 = p__23426;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23429,(0),null);
var ticket_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23429,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"comments","comments",-293346423),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),true),new cljs.core.Keyword(null,"http","http",382524695),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"method","method",55703592),new cljs.core.Keyword(null,"get","get",1683182755),new cljs.core.Keyword(null,"url","url",276297046),ticket_system.api.api_url(["/api/v1/tickets/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ticket_id),"/comments"].join('')),new cljs.core.Keyword(null,"token","token",-1211463215),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"token","token",-1211463215)], null)),new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("comments","fetch-success","comments/fetch-success",549411131)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("comments","fetch-failure","comments/fetch-failure",-1103130709)], null)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("comments","fetch-success","comments/fetch-success",549411131),(function (db,p__23436){
var vec__23438 = p__23436;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23438,(0),null);
var response = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23438,(1),null);
return cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"comments","comments",-293346423),new cljs.core.Keyword(null,"items","items",1031954938)], null),new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(response)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"comments","comments",-293346423),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),false);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("comments","fetch-failure","comments/fetch-failure",-1103130709),(function (db,_){
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"comments","comments",-293346423),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),false);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("comment","create","comment/create",-70604695),(function (p__23442,p__23443){
var map__23445 = p__23442;
var map__23445__$1 = cljs.core.__destructure_map(map__23445);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23445__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23446 = p__23443;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23446,(0),null);
var ticket_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23446,(1),null);
var data = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23446,(2),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"comment-form","comment-form",-978581577),new cljs.core.Keyword(null,"submitting?","submitting?",1281507942)], null),true),new cljs.core.Keyword(null,"http","http",382524695),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"method","method",55703592),new cljs.core.Keyword(null,"post","post",269697687),new cljs.core.Keyword(null,"url","url",276297046),ticket_system.api.api_url(["/api/v1/tickets/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ticket_id),"/comments"].join('')),new cljs.core.Keyword(null,"body","body",-2049205669),data,new cljs.core.Keyword(null,"token","token",-1211463215),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"token","token",-1211463215)], null)),new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("comment","create-success","comment/create-success",-486588568),ticket_id], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("comment","create-failure","comment/create-failure",1416683060)], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("comment","create-success","comment/create-success",-486588568),(function (p__23455,p__23456){
var map__23457 = p__23455;
var map__23457__$1 = cljs.core.__destructure_map(map__23457);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23457__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23458 = p__23456;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23458,(0),null);
var ticket_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23458,(1),null);
var _response = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23458,(2),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"comment-form","comment-form",-978581577),new cljs.core.Keyword(null,"submitting?","submitting?",1281507942)], null),false),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"comment-form","comment-form",-978581577),new cljs.core.Keyword(null,"body","body",-2049205669)], null),""),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"comment-form","comment-form",-978581577),new cljs.core.Keyword(null,"internal","internal",-854870097)], null),false),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("comments","fetch","comments/fetch",-1415954896),ticket_id], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("comment","create-failure","comment/create-failure",1416683060),(function (db,_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"comment-form","comment-form",-978581577),new cljs.core.Keyword(null,"submitting?","submitting?",1281507942)], null),false),new cljs.core.Keyword(null,"notification","notification",-222338233),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"message","message",-406056002),"Failed to add comment"], null));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("contacts","fetch","contacts/fetch",-1395739313),(function (p__23480,_){
var map__23482 = p__23480;
var map__23482__$1 = cljs.core.__destructure_map(map__23482);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23482__$1,new cljs.core.Keyword(null,"db","db",993250759));
var meta = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"contacts","contacts",333503174),new cljs.core.Keyword(null,"meta","meta",1499536964)], null));
var search = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"contacts","contacts",333503174),new cljs.core.Keyword(null,"search","search",1564939822)], null));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"contacts","contacts",333503174),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),true),new cljs.core.Keyword(null,"http","http",382524695),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"method","method",55703592),new cljs.core.Keyword(null,"get","get",1683182755),new cljs.core.Keyword(null,"url","url",276297046),[ticket_system.api.api_url("/api/v1/contacts"),"?page=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"page","page",849072397).cljs$core$IFn$_invoke$arity$1(meta)),"&per-page=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"per-page","per-page",-54905429).cljs$core$IFn$_invoke$arity$1(meta)),(cljs.core.truth_(search)?["&search=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(encodeURIComponent(search))].join(''):null)].join(''),new cljs.core.Keyword(null,"token","token",-1211463215),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"token","token",-1211463215)], null)),new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("contacts","fetch-success","contacts/fetch-success",452185054)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("contacts","fetch-failure","contacts/fetch-failure",-598339250)], null)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("contacts","fetch-success","contacts/fetch-success",452185054),(function (db,p__23489){
var vec__23490 = p__23489;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23490,(0),null);
var response = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23490,(1),null);
return cljs.core.assoc_in(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"contacts","contacts",333503174),new cljs.core.Keyword(null,"items","items",1031954938)], null),new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(response)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"contacts","contacts",333503174),new cljs.core.Keyword(null,"meta","meta",1499536964)], null),new cljs.core.Keyword(null,"meta","meta",1499536964).cljs$core$IFn$_invoke$arity$1(response)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"contacts","contacts",333503174),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),false);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("contacts","fetch-failure","contacts/fetch-failure",-598339250),(function (db,_){
return cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"contacts","contacts",333503174),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),false),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"contacts","contacts",333503174),new cljs.core.Keyword(null,"error","error",-978969032)], null),"Failed to load contacts");
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("contact","create","contact/create",-63713624),(function (p__23493,p__23494){
var map__23495 = p__23493;
var map__23495__$1 = cljs.core.__destructure_map(map__23495);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23495__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23497 = p__23494;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23497,(0),null);
var data = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23497,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"contact-form","contact-form",71477419),new cljs.core.Keyword(null,"submitting?","submitting?",1281507942)], null),true),new cljs.core.Keyword(null,"http","http",382524695),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"method","method",55703592),new cljs.core.Keyword(null,"post","post",269697687),new cljs.core.Keyword(null,"url","url",276297046),ticket_system.api.api_url("/api/v1/contacts"),new cljs.core.Keyword(null,"body","body",-2049205669),data,new cljs.core.Keyword(null,"token","token",-1211463215),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"token","token",-1211463215)], null)),new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("contact","save-success","contact/save-success",117954822)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("contact","save-failure","contact/save-failure",129177496)], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("contact","save-success","contact/save-success",117954822),(function (p__23501,_){
var map__23502 = p__23501;
var map__23502__$1 = cljs.core.__destructure_map(map__23502);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23502__$1,new cljs.core.Keyword(null,"db","db",993250759));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"contact-form","contact-form",71477419),new cljs.core.Keyword(null,"submitting?","submitting?",1281507942)], null),false),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"contact-form","contact-form",71477419),new cljs.core.Keyword(null,"data","data",-232669377)], null),cljs.core.PersistentArrayMap.EMPTY),new cljs.core.Keyword(null,"notification","notification",-222338233),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"success","success",1890645906),new cljs.core.Keyword(null,"message","message",-406056002),"Contact saved"], null)),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("contacts","fetch","contacts/fetch",-1395739313)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("contact","save-failure","contact/save-failure",129177496),(function (db,p__23503){
var vec__23505 = p__23503;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23505,(0),null);
var response = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23505,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"contact-form","contact-form",71477419),new cljs.core.Keyword(null,"submitting?","submitting?",1281507942)], null),false),new cljs.core.Keyword(null,"notification","notification",-222338233),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"message","message",-406056002),"Failed to save contact"], null));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("users","fetch","users/fetch",-1001943548),(function (p__23508,_){
var map__23509 = p__23508;
var map__23509__$1 = cljs.core.__destructure_map(map__23509);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23509__$1,new cljs.core.Keyword(null,"db","db",993250759));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"users","users",-713552705),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),true),new cljs.core.Keyword(null,"http","http",382524695),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"method","method",55703592),new cljs.core.Keyword(null,"get","get",1683182755),new cljs.core.Keyword(null,"url","url",276297046),ticket_system.api.api_url("/api/v1/users"),new cljs.core.Keyword(null,"token","token",-1211463215),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"token","token",-1211463215)], null)),new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("users","fetch-success","users/fetch-success",-210982489)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("users","fetch-failure","users/fetch-failure",1959706519)], null)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("users","fetch-success","users/fetch-success",-210982489),(function (db,p__23522){
var vec__23525 = p__23522;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23525,(0),null);
var response = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23525,(1),null);
return cljs.core.assoc_in(cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"users","users",-713552705),new cljs.core.Keyword(null,"items","items",1031954938)], null),new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(response)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"users","users",-713552705),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),false);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("users","fetch-failure","users/fetch-failure",1959706519),(function (db,_){
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"users","users",-713552705),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),false);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("notification","clear","notification/clear",755490892),(function (db,_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"notification","notification",-222338233),null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("notification","show","notification/show",1864741804),(function (p__23533,p__23534){
var map__23536 = p__23533;
var map__23536__$1 = cljs.core.__destructure_map(map__23536);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23536__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23537 = p__23534;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23537,(0),null);
var notification = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23537,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"notification","notification",-222338233),notification),new cljs.core.Keyword(null,"dispatch-later","dispatch-later",291951390),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ms","ms",-1152709733),(4000),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("notification","clear","notification/clear",755490892)], null)], null)], null)], null);
}));

//# sourceMappingURL=ticket_system.api.js.map
