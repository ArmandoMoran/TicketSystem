goog.provide('shadow.cljs.devtools.client.browser');
shadow.cljs.devtools.client.browser.devtools_msg = (function shadow$cljs$devtools$client$browser$devtools_msg(var_args){
var args__5732__auto__ = [];
var len__5726__auto___23936 = arguments.length;
var i__5727__auto___23937 = (0);
while(true){
if((i__5727__auto___23937 < len__5726__auto___23936)){
args__5732__auto__.push((arguments[i__5727__auto___23937]));

var G__23938 = (i__5727__auto___23937 + (1));
i__5727__auto___23937 = G__23938;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic = (function (msg,args){
if(shadow.cljs.devtools.client.env.log){
if(cljs.core.seq(shadow.cljs.devtools.client.env.log_style)){
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [["%cshadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join(''),shadow.cljs.devtools.client.env.log_style], null),args)));
} else {
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [["shadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join('')], null),args)));
}
} else {
return null;
}
}));

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$applyTo = (function (seq23635){
var G__23637 = cljs.core.first(seq23635);
var seq23635__$1 = cljs.core.next(seq23635);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__23637,seq23635__$1);
}));

shadow.cljs.devtools.client.browser.script_eval = (function shadow$cljs$devtools$client$browser$script_eval(code){
return goog.globalEval(code);
});
shadow.cljs.devtools.client.browser.do_js_load = (function shadow$cljs$devtools$client$browser$do_js_load(sources){
var seq__23646 = cljs.core.seq(sources);
var chunk__23647 = null;
var count__23648 = (0);
var i__23649 = (0);
while(true){
if((i__23649 < count__23648)){
var map__23662 = chunk__23647.cljs$core$IIndexed$_nth$arity$2(null, i__23649);
var map__23662__$1 = cljs.core.__destructure_map(map__23662);
var src = map__23662__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23662__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23662__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23662__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23662__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e23663){var e_23939 = e23663;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_23939);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_23939.message)].join('')));
}

var G__23940 = seq__23646;
var G__23941 = chunk__23647;
var G__23942 = count__23648;
var G__23943 = (i__23649 + (1));
seq__23646 = G__23940;
chunk__23647 = G__23941;
count__23648 = G__23942;
i__23649 = G__23943;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__23646);
if(temp__5804__auto__){
var seq__23646__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__23646__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__23646__$1);
var G__23944 = cljs.core.chunk_rest(seq__23646__$1);
var G__23945 = c__5525__auto__;
var G__23946 = cljs.core.count(c__5525__auto__);
var G__23947 = (0);
seq__23646 = G__23944;
chunk__23647 = G__23945;
count__23648 = G__23946;
i__23649 = G__23947;
continue;
} else {
var map__23664 = cljs.core.first(seq__23646__$1);
var map__23664__$1 = cljs.core.__destructure_map(map__23664);
var src = map__23664__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23664__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23664__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23664__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23664__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e23665){var e_23948 = e23665;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_23948);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_23948.message)].join('')));
}

var G__23949 = cljs.core.next(seq__23646__$1);
var G__23950 = null;
var G__23951 = (0);
var G__23952 = (0);
seq__23646 = G__23949;
chunk__23647 = G__23950;
count__23648 = G__23951;
i__23649 = G__23952;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.do_js_reload = (function shadow$cljs$devtools$client$browser$do_js_reload(msg,sources,complete_fn,failure_fn){
return shadow.cljs.devtools.client.env.do_js_reload.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(msg,new cljs.core.Keyword(null,"log-missing-fn","log-missing-fn",732676765),(function (fn_sym){
return null;
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"log-call-async","log-call-async",183826192),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call async ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
}),new cljs.core.Keyword(null,"log-call","log-call",412404391),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
})], 0)),(function (){
return shadow.cljs.devtools.client.browser.do_js_load(sources);
}),complete_fn,failure_fn);
});
/**
 * when (require '["some-str" :as x]) is done at the REPL we need to manually call the shadow.js.require for it
 * since the file only adds the shadow$provide. only need to do this for shadow-js.
 */
shadow.cljs.devtools.client.browser.do_js_requires = (function shadow$cljs$devtools$client$browser$do_js_requires(js_requires){
var seq__23669 = cljs.core.seq(js_requires);
var chunk__23670 = null;
var count__23671 = (0);
var i__23672 = (0);
while(true){
if((i__23672 < count__23671)){
var js_ns = chunk__23670.cljs$core$IIndexed$_nth$arity$2(null, i__23672);
var require_str_23953 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_23953);


var G__23954 = seq__23669;
var G__23955 = chunk__23670;
var G__23956 = count__23671;
var G__23957 = (i__23672 + (1));
seq__23669 = G__23954;
chunk__23670 = G__23955;
count__23671 = G__23956;
i__23672 = G__23957;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__23669);
if(temp__5804__auto__){
var seq__23669__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__23669__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__23669__$1);
var G__23958 = cljs.core.chunk_rest(seq__23669__$1);
var G__23959 = c__5525__auto__;
var G__23960 = cljs.core.count(c__5525__auto__);
var G__23961 = (0);
seq__23669 = G__23958;
chunk__23670 = G__23959;
count__23671 = G__23960;
i__23672 = G__23961;
continue;
} else {
var js_ns = cljs.core.first(seq__23669__$1);
var require_str_23962 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_23962);


var G__23963 = cljs.core.next(seq__23669__$1);
var G__23964 = null;
var G__23965 = (0);
var G__23966 = (0);
seq__23669 = G__23963;
chunk__23670 = G__23964;
count__23671 = G__23965;
i__23672 = G__23966;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.handle_build_complete = (function shadow$cljs$devtools$client$browser$handle_build_complete(runtime,p__23675){
var map__23676 = p__23675;
var map__23676__$1 = cljs.core.__destructure_map(map__23676);
var msg = map__23676__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23676__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23676__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var warnings = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.distinct.cljs$core$IFn$_invoke$arity$1((function (){var iter__5480__auto__ = (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__23677(s__23678){
return (new cljs.core.LazySeq(null,(function (){
var s__23678__$1 = s__23678;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__23678__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var map__23684 = cljs.core.first(xs__6360__auto__);
var map__23684__$1 = cljs.core.__destructure_map(map__23684);
var src = map__23684__$1;
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23684__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var warnings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23684__$1,new cljs.core.Keyword(null,"warnings","warnings",-735437651));
if(cljs.core.not(new cljs.core.Keyword(null,"from-jar","from-jar",1050932827).cljs$core$IFn$_invoke$arity$1(src))){
var iterys__5476__auto__ = ((function (s__23678__$1,map__23684,map__23684__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__23676,map__23676__$1,msg,info,reload_info){
return (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__23677_$_iter__23679(s__23680){
return (new cljs.core.LazySeq(null,((function (s__23678__$1,map__23684,map__23684__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__23676,map__23676__$1,msg,info,reload_info){
return (function (){
var s__23680__$1 = s__23680;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__23680__$1);
if(temp__5804__auto____$1){
var s__23680__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__23680__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__23680__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__23682 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__23681 = (0);
while(true){
if((i__23681 < size__5479__auto__)){
var warning = cljs.core._nth(c__5478__auto__,i__23681);
cljs.core.chunk_append(b__23682,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name));

var G__23967 = (i__23681 + (1));
i__23681 = G__23967;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__23682),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__23677_$_iter__23679(cljs.core.chunk_rest(s__23680__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__23682),null);
}
} else {
var warning = cljs.core.first(s__23680__$2);
return cljs.core.cons(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__23677_$_iter__23679(cljs.core.rest(s__23680__$2)));
}
} else {
return null;
}
break;
}
});})(s__23678__$1,map__23684,map__23684__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__23676,map__23676__$1,msg,info,reload_info))
,null,null));
});})(s__23678__$1,map__23684,map__23684__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__23676,map__23676__$1,msg,info,reload_info))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(warnings));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__23677(cljs.core.rest(s__23678__$1)));
} else {
var G__23968 = cljs.core.rest(s__23678__$1);
s__23678__$1 = G__23968;
continue;
}
} else {
var G__23969 = cljs.core.rest(s__23678__$1);
s__23678__$1 = G__23969;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"sources","sources",-321166424).cljs$core$IFn$_invoke$arity$1(info));
})()));
if(shadow.cljs.devtools.client.env.log){
var seq__23685_23970 = cljs.core.seq(warnings);
var chunk__23686_23971 = null;
var count__23687_23972 = (0);
var i__23688_23973 = (0);
while(true){
if((i__23688_23973 < count__23687_23972)){
var map__23692_23974 = chunk__23686_23971.cljs$core$IIndexed$_nth$arity$2(null, i__23688_23973);
var map__23692_23975__$1 = cljs.core.__destructure_map(map__23692_23974);
var w_23976 = map__23692_23975__$1;
var msg_23977__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23692_23975__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_23978 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23692_23975__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_23979 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23692_23975__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_23980 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23692_23975__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_23980)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_23978),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_23979),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_23977__$1)].join(''));


var G__23981 = seq__23685_23970;
var G__23982 = chunk__23686_23971;
var G__23983 = count__23687_23972;
var G__23984 = (i__23688_23973 + (1));
seq__23685_23970 = G__23981;
chunk__23686_23971 = G__23982;
count__23687_23972 = G__23983;
i__23688_23973 = G__23984;
continue;
} else {
var temp__5804__auto___23985 = cljs.core.seq(seq__23685_23970);
if(temp__5804__auto___23985){
var seq__23685_23986__$1 = temp__5804__auto___23985;
if(cljs.core.chunked_seq_QMARK_(seq__23685_23986__$1)){
var c__5525__auto___23987 = cljs.core.chunk_first(seq__23685_23986__$1);
var G__23988 = cljs.core.chunk_rest(seq__23685_23986__$1);
var G__23989 = c__5525__auto___23987;
var G__23990 = cljs.core.count(c__5525__auto___23987);
var G__23991 = (0);
seq__23685_23970 = G__23988;
chunk__23686_23971 = G__23989;
count__23687_23972 = G__23990;
i__23688_23973 = G__23991;
continue;
} else {
var map__23693_23992 = cljs.core.first(seq__23685_23986__$1);
var map__23693_23993__$1 = cljs.core.__destructure_map(map__23693_23992);
var w_23994 = map__23693_23993__$1;
var msg_23995__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23693_23993__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_23996 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23693_23993__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_23997 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23693_23993__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_23998 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23693_23993__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_23998)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_23996),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_23997),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_23995__$1)].join(''));


var G__23999 = cljs.core.next(seq__23685_23986__$1);
var G__24000 = null;
var G__24001 = (0);
var G__24002 = (0);
seq__23685_23970 = G__23999;
chunk__23686_23971 = G__24000;
count__23687_23972 = G__24001;
i__23688_23973 = G__24002;
continue;
}
} else {
}
}
break;
}
} else {
}

if((!(shadow.cljs.devtools.client.env.autoload))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(((cljs.core.empty_QMARK_(warnings)) || (shadow.cljs.devtools.client.env.ignore_warnings))){
var sources_to_get = shadow.cljs.devtools.client.env.filter_reload_sources(info,reload_info);
if(cljs.core.not(cljs.core.seq(sources_to_get))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"after-load","after-load",-1278503285)], null)))){
} else {
shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("reloading code but no :after-load hooks are configured!",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["https://shadow-cljs.github.io/docs/UsersGuide.html#_lifecycle_hooks"], 0));
}

return shadow.cljs.devtools.client.shared.load_sources(runtime,sources_to_get,(function (p1__23674_SHARP_){
return shadow.cljs.devtools.client.browser.do_js_reload(msg,p1__23674_SHARP_,shadow.cljs.devtools.client.hud.load_end_success,shadow.cljs.devtools.client.hud.load_failure);
}));
}
} else {
return null;
}
}
});
shadow.cljs.devtools.client.browser.page_load_uri = (cljs.core.truth_(goog.global.document)?goog.Uri.parse(document.location.href):null);
shadow.cljs.devtools.client.browser.match_paths = (function shadow$cljs$devtools$client$browser$match_paths(old,new$){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("file",shadow.cljs.devtools.client.browser.page_load_uri.getScheme())){
var rel_new = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(new$,(1));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(old,rel_new)) || (clojure.string.starts_with_QMARK_(old,[rel_new,"?"].join(''))))){
return rel_new;
} else {
return null;
}
} else {
var node_uri = goog.Uri.parse(old);
var node_uri_resolved = shadow.cljs.devtools.client.browser.page_load_uri.resolve(node_uri);
var node_abs = node_uri_resolved.getPath();
var and__5000__auto__ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$1(shadow.cljs.devtools.client.browser.page_load_uri.hasSameDomainAs(node_uri))) || (cljs.core.not(node_uri.hasDomain())));
if(and__5000__auto__){
var and__5000__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(node_abs,new$);
if(and__5000__auto____$1){
return new$;
} else {
return and__5000__auto____$1;
}
} else {
return and__5000__auto__;
}
}
});
shadow.cljs.devtools.client.browser.handle_asset_update = (function shadow$cljs$devtools$client$browser$handle_asset_update(p__23694){
var map__23695 = p__23694;
var map__23695__$1 = cljs.core.__destructure_map(map__23695);
var msg = map__23695__$1;
var updates = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23695__$1,new cljs.core.Keyword(null,"updates","updates",2013983452));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23695__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var seq__23696 = cljs.core.seq(updates);
var chunk__23698 = null;
var count__23699 = (0);
var i__23700 = (0);
while(true){
if((i__23700 < count__23699)){
var path = chunk__23698.cljs$core$IIndexed$_nth$arity$2(null, i__23700);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__23810_24003 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__23814_24004 = null;
var count__23815_24005 = (0);
var i__23816_24006 = (0);
while(true){
if((i__23816_24006 < count__23815_24005)){
var node_24007 = chunk__23814_24004.cljs$core$IIndexed$_nth$arity$2(null, i__23816_24006);
if(cljs.core.not(node_24007.shadow$old)){
var path_match_24008 = shadow.cljs.devtools.client.browser.match_paths(node_24007.getAttribute("href"),path);
if(cljs.core.truth_(path_match_24008)){
var new_link_24009 = (function (){var G__23842 = node_24007.cloneNode(true);
G__23842.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_24008),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__23842;
})();
(node_24007.shadow$old = true);

(new_link_24009.onload = ((function (seq__23810_24003,chunk__23814_24004,count__23815_24005,i__23816_24006,seq__23696,chunk__23698,count__23699,i__23700,new_link_24009,path_match_24008,node_24007,path,map__23695,map__23695__$1,msg,updates,reload_info){
return (function (e){
var seq__23843_24010 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__23845_24011 = null;
var count__23846_24012 = (0);
var i__23847_24013 = (0);
while(true){
if((i__23847_24013 < count__23846_24012)){
var map__23851_24014 = chunk__23845_24011.cljs$core$IIndexed$_nth$arity$2(null, i__23847_24013);
var map__23851_24015__$1 = cljs.core.__destructure_map(map__23851_24014);
var task_24016 = map__23851_24015__$1;
var fn_str_24017 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23851_24015__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_24018 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23851_24015__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_24019 = goog.getObjectByName(fn_str_24017,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_24018)].join(''));

(fn_obj_24019.cljs$core$IFn$_invoke$arity$2 ? fn_obj_24019.cljs$core$IFn$_invoke$arity$2(path,new_link_24009) : fn_obj_24019.call(null, path,new_link_24009));


var G__24020 = seq__23843_24010;
var G__24021 = chunk__23845_24011;
var G__24022 = count__23846_24012;
var G__24023 = (i__23847_24013 + (1));
seq__23843_24010 = G__24020;
chunk__23845_24011 = G__24021;
count__23846_24012 = G__24022;
i__23847_24013 = G__24023;
continue;
} else {
var temp__5804__auto___24024 = cljs.core.seq(seq__23843_24010);
if(temp__5804__auto___24024){
var seq__23843_24025__$1 = temp__5804__auto___24024;
if(cljs.core.chunked_seq_QMARK_(seq__23843_24025__$1)){
var c__5525__auto___24026 = cljs.core.chunk_first(seq__23843_24025__$1);
var G__24027 = cljs.core.chunk_rest(seq__23843_24025__$1);
var G__24028 = c__5525__auto___24026;
var G__24029 = cljs.core.count(c__5525__auto___24026);
var G__24030 = (0);
seq__23843_24010 = G__24027;
chunk__23845_24011 = G__24028;
count__23846_24012 = G__24029;
i__23847_24013 = G__24030;
continue;
} else {
var map__23852_24031 = cljs.core.first(seq__23843_24025__$1);
var map__23852_24032__$1 = cljs.core.__destructure_map(map__23852_24031);
var task_24033 = map__23852_24032__$1;
var fn_str_24034 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23852_24032__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_24035 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23852_24032__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_24036 = goog.getObjectByName(fn_str_24034,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_24035)].join(''));

(fn_obj_24036.cljs$core$IFn$_invoke$arity$2 ? fn_obj_24036.cljs$core$IFn$_invoke$arity$2(path,new_link_24009) : fn_obj_24036.call(null, path,new_link_24009));


var G__24037 = cljs.core.next(seq__23843_24025__$1);
var G__24038 = null;
var G__24039 = (0);
var G__24040 = (0);
seq__23843_24010 = G__24037;
chunk__23845_24011 = G__24038;
count__23846_24012 = G__24039;
i__23847_24013 = G__24040;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_24007);
});})(seq__23810_24003,chunk__23814_24004,count__23815_24005,i__23816_24006,seq__23696,chunk__23698,count__23699,i__23700,new_link_24009,path_match_24008,node_24007,path,map__23695,map__23695__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_24008], 0));

goog.dom.insertSiblingAfter(new_link_24009,node_24007);


var G__24041 = seq__23810_24003;
var G__24042 = chunk__23814_24004;
var G__24043 = count__23815_24005;
var G__24044 = (i__23816_24006 + (1));
seq__23810_24003 = G__24041;
chunk__23814_24004 = G__24042;
count__23815_24005 = G__24043;
i__23816_24006 = G__24044;
continue;
} else {
var G__24045 = seq__23810_24003;
var G__24046 = chunk__23814_24004;
var G__24047 = count__23815_24005;
var G__24048 = (i__23816_24006 + (1));
seq__23810_24003 = G__24045;
chunk__23814_24004 = G__24046;
count__23815_24005 = G__24047;
i__23816_24006 = G__24048;
continue;
}
} else {
var G__24049 = seq__23810_24003;
var G__24050 = chunk__23814_24004;
var G__24051 = count__23815_24005;
var G__24052 = (i__23816_24006 + (1));
seq__23810_24003 = G__24049;
chunk__23814_24004 = G__24050;
count__23815_24005 = G__24051;
i__23816_24006 = G__24052;
continue;
}
} else {
var temp__5804__auto___24053 = cljs.core.seq(seq__23810_24003);
if(temp__5804__auto___24053){
var seq__23810_24054__$1 = temp__5804__auto___24053;
if(cljs.core.chunked_seq_QMARK_(seq__23810_24054__$1)){
var c__5525__auto___24055 = cljs.core.chunk_first(seq__23810_24054__$1);
var G__24056 = cljs.core.chunk_rest(seq__23810_24054__$1);
var G__24057 = c__5525__auto___24055;
var G__24058 = cljs.core.count(c__5525__auto___24055);
var G__24059 = (0);
seq__23810_24003 = G__24056;
chunk__23814_24004 = G__24057;
count__23815_24005 = G__24058;
i__23816_24006 = G__24059;
continue;
} else {
var node_24060 = cljs.core.first(seq__23810_24054__$1);
if(cljs.core.not(node_24060.shadow$old)){
var path_match_24061 = shadow.cljs.devtools.client.browser.match_paths(node_24060.getAttribute("href"),path);
if(cljs.core.truth_(path_match_24061)){
var new_link_24062 = (function (){var G__23853 = node_24060.cloneNode(true);
G__23853.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_24061),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__23853;
})();
(node_24060.shadow$old = true);

(new_link_24062.onload = ((function (seq__23810_24003,chunk__23814_24004,count__23815_24005,i__23816_24006,seq__23696,chunk__23698,count__23699,i__23700,new_link_24062,path_match_24061,node_24060,seq__23810_24054__$1,temp__5804__auto___24053,path,map__23695,map__23695__$1,msg,updates,reload_info){
return (function (e){
var seq__23854_24063 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__23856_24064 = null;
var count__23857_24065 = (0);
var i__23858_24066 = (0);
while(true){
if((i__23858_24066 < count__23857_24065)){
var map__23862_24067 = chunk__23856_24064.cljs$core$IIndexed$_nth$arity$2(null, i__23858_24066);
var map__23862_24068__$1 = cljs.core.__destructure_map(map__23862_24067);
var task_24069 = map__23862_24068__$1;
var fn_str_24070 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23862_24068__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_24071 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23862_24068__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_24072 = goog.getObjectByName(fn_str_24070,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_24071)].join(''));

(fn_obj_24072.cljs$core$IFn$_invoke$arity$2 ? fn_obj_24072.cljs$core$IFn$_invoke$arity$2(path,new_link_24062) : fn_obj_24072.call(null, path,new_link_24062));


var G__24073 = seq__23854_24063;
var G__24074 = chunk__23856_24064;
var G__24075 = count__23857_24065;
var G__24076 = (i__23858_24066 + (1));
seq__23854_24063 = G__24073;
chunk__23856_24064 = G__24074;
count__23857_24065 = G__24075;
i__23858_24066 = G__24076;
continue;
} else {
var temp__5804__auto___24077__$1 = cljs.core.seq(seq__23854_24063);
if(temp__5804__auto___24077__$1){
var seq__23854_24078__$1 = temp__5804__auto___24077__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23854_24078__$1)){
var c__5525__auto___24079 = cljs.core.chunk_first(seq__23854_24078__$1);
var G__24080 = cljs.core.chunk_rest(seq__23854_24078__$1);
var G__24081 = c__5525__auto___24079;
var G__24082 = cljs.core.count(c__5525__auto___24079);
var G__24083 = (0);
seq__23854_24063 = G__24080;
chunk__23856_24064 = G__24081;
count__23857_24065 = G__24082;
i__23858_24066 = G__24083;
continue;
} else {
var map__23863_24084 = cljs.core.first(seq__23854_24078__$1);
var map__23863_24085__$1 = cljs.core.__destructure_map(map__23863_24084);
var task_24086 = map__23863_24085__$1;
var fn_str_24087 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23863_24085__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_24088 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23863_24085__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_24089 = goog.getObjectByName(fn_str_24087,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_24088)].join(''));

(fn_obj_24089.cljs$core$IFn$_invoke$arity$2 ? fn_obj_24089.cljs$core$IFn$_invoke$arity$2(path,new_link_24062) : fn_obj_24089.call(null, path,new_link_24062));


var G__24090 = cljs.core.next(seq__23854_24078__$1);
var G__24091 = null;
var G__24092 = (0);
var G__24093 = (0);
seq__23854_24063 = G__24090;
chunk__23856_24064 = G__24091;
count__23857_24065 = G__24092;
i__23858_24066 = G__24093;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_24060);
});})(seq__23810_24003,chunk__23814_24004,count__23815_24005,i__23816_24006,seq__23696,chunk__23698,count__23699,i__23700,new_link_24062,path_match_24061,node_24060,seq__23810_24054__$1,temp__5804__auto___24053,path,map__23695,map__23695__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_24061], 0));

goog.dom.insertSiblingAfter(new_link_24062,node_24060);


var G__24094 = cljs.core.next(seq__23810_24054__$1);
var G__24095 = null;
var G__24096 = (0);
var G__24097 = (0);
seq__23810_24003 = G__24094;
chunk__23814_24004 = G__24095;
count__23815_24005 = G__24096;
i__23816_24006 = G__24097;
continue;
} else {
var G__24098 = cljs.core.next(seq__23810_24054__$1);
var G__24099 = null;
var G__24100 = (0);
var G__24101 = (0);
seq__23810_24003 = G__24098;
chunk__23814_24004 = G__24099;
count__23815_24005 = G__24100;
i__23816_24006 = G__24101;
continue;
}
} else {
var G__24102 = cljs.core.next(seq__23810_24054__$1);
var G__24103 = null;
var G__24104 = (0);
var G__24105 = (0);
seq__23810_24003 = G__24102;
chunk__23814_24004 = G__24103;
count__23815_24005 = G__24104;
i__23816_24006 = G__24105;
continue;
}
}
} else {
}
}
break;
}


var G__24106 = seq__23696;
var G__24107 = chunk__23698;
var G__24108 = count__23699;
var G__24109 = (i__23700 + (1));
seq__23696 = G__24106;
chunk__23698 = G__24107;
count__23699 = G__24108;
i__23700 = G__24109;
continue;
} else {
var G__24110 = seq__23696;
var G__24111 = chunk__23698;
var G__24112 = count__23699;
var G__24113 = (i__23700 + (1));
seq__23696 = G__24110;
chunk__23698 = G__24111;
count__23699 = G__24112;
i__23700 = G__24113;
continue;
}
} else {
var temp__5804__auto__ = cljs.core.seq(seq__23696);
if(temp__5804__auto__){
var seq__23696__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__23696__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__23696__$1);
var G__24114 = cljs.core.chunk_rest(seq__23696__$1);
var G__24115 = c__5525__auto__;
var G__24116 = cljs.core.count(c__5525__auto__);
var G__24117 = (0);
seq__23696 = G__24114;
chunk__23698 = G__24115;
count__23699 = G__24116;
i__23700 = G__24117;
continue;
} else {
var path = cljs.core.first(seq__23696__$1);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__23864_24118 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__23868_24119 = null;
var count__23869_24120 = (0);
var i__23870_24121 = (0);
while(true){
if((i__23870_24121 < count__23869_24120)){
var node_24122 = chunk__23868_24119.cljs$core$IIndexed$_nth$arity$2(null, i__23870_24121);
if(cljs.core.not(node_24122.shadow$old)){
var path_match_24123 = shadow.cljs.devtools.client.browser.match_paths(node_24122.getAttribute("href"),path);
if(cljs.core.truth_(path_match_24123)){
var new_link_24124 = (function (){var G__23896 = node_24122.cloneNode(true);
G__23896.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_24123),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__23896;
})();
(node_24122.shadow$old = true);

(new_link_24124.onload = ((function (seq__23864_24118,chunk__23868_24119,count__23869_24120,i__23870_24121,seq__23696,chunk__23698,count__23699,i__23700,new_link_24124,path_match_24123,node_24122,path,seq__23696__$1,temp__5804__auto__,map__23695,map__23695__$1,msg,updates,reload_info){
return (function (e){
var seq__23897_24125 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__23899_24126 = null;
var count__23900_24127 = (0);
var i__23901_24128 = (0);
while(true){
if((i__23901_24128 < count__23900_24127)){
var map__23905_24129 = chunk__23899_24126.cljs$core$IIndexed$_nth$arity$2(null, i__23901_24128);
var map__23905_24130__$1 = cljs.core.__destructure_map(map__23905_24129);
var task_24131 = map__23905_24130__$1;
var fn_str_24132 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23905_24130__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_24133 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23905_24130__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_24134 = goog.getObjectByName(fn_str_24132,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_24133)].join(''));

(fn_obj_24134.cljs$core$IFn$_invoke$arity$2 ? fn_obj_24134.cljs$core$IFn$_invoke$arity$2(path,new_link_24124) : fn_obj_24134.call(null, path,new_link_24124));


var G__24135 = seq__23897_24125;
var G__24136 = chunk__23899_24126;
var G__24137 = count__23900_24127;
var G__24138 = (i__23901_24128 + (1));
seq__23897_24125 = G__24135;
chunk__23899_24126 = G__24136;
count__23900_24127 = G__24137;
i__23901_24128 = G__24138;
continue;
} else {
var temp__5804__auto___24139__$1 = cljs.core.seq(seq__23897_24125);
if(temp__5804__auto___24139__$1){
var seq__23897_24140__$1 = temp__5804__auto___24139__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23897_24140__$1)){
var c__5525__auto___24141 = cljs.core.chunk_first(seq__23897_24140__$1);
var G__24142 = cljs.core.chunk_rest(seq__23897_24140__$1);
var G__24143 = c__5525__auto___24141;
var G__24144 = cljs.core.count(c__5525__auto___24141);
var G__24145 = (0);
seq__23897_24125 = G__24142;
chunk__23899_24126 = G__24143;
count__23900_24127 = G__24144;
i__23901_24128 = G__24145;
continue;
} else {
var map__23906_24146 = cljs.core.first(seq__23897_24140__$1);
var map__23906_24147__$1 = cljs.core.__destructure_map(map__23906_24146);
var task_24148 = map__23906_24147__$1;
var fn_str_24149 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23906_24147__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_24150 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23906_24147__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_24151 = goog.getObjectByName(fn_str_24149,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_24150)].join(''));

(fn_obj_24151.cljs$core$IFn$_invoke$arity$2 ? fn_obj_24151.cljs$core$IFn$_invoke$arity$2(path,new_link_24124) : fn_obj_24151.call(null, path,new_link_24124));


var G__24152 = cljs.core.next(seq__23897_24140__$1);
var G__24153 = null;
var G__24154 = (0);
var G__24155 = (0);
seq__23897_24125 = G__24152;
chunk__23899_24126 = G__24153;
count__23900_24127 = G__24154;
i__23901_24128 = G__24155;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_24122);
});})(seq__23864_24118,chunk__23868_24119,count__23869_24120,i__23870_24121,seq__23696,chunk__23698,count__23699,i__23700,new_link_24124,path_match_24123,node_24122,path,seq__23696__$1,temp__5804__auto__,map__23695,map__23695__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_24123], 0));

goog.dom.insertSiblingAfter(new_link_24124,node_24122);


var G__24156 = seq__23864_24118;
var G__24157 = chunk__23868_24119;
var G__24158 = count__23869_24120;
var G__24159 = (i__23870_24121 + (1));
seq__23864_24118 = G__24156;
chunk__23868_24119 = G__24157;
count__23869_24120 = G__24158;
i__23870_24121 = G__24159;
continue;
} else {
var G__24160 = seq__23864_24118;
var G__24161 = chunk__23868_24119;
var G__24162 = count__23869_24120;
var G__24163 = (i__23870_24121 + (1));
seq__23864_24118 = G__24160;
chunk__23868_24119 = G__24161;
count__23869_24120 = G__24162;
i__23870_24121 = G__24163;
continue;
}
} else {
var G__24164 = seq__23864_24118;
var G__24165 = chunk__23868_24119;
var G__24166 = count__23869_24120;
var G__24167 = (i__23870_24121 + (1));
seq__23864_24118 = G__24164;
chunk__23868_24119 = G__24165;
count__23869_24120 = G__24166;
i__23870_24121 = G__24167;
continue;
}
} else {
var temp__5804__auto___24168__$1 = cljs.core.seq(seq__23864_24118);
if(temp__5804__auto___24168__$1){
var seq__23864_24169__$1 = temp__5804__auto___24168__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23864_24169__$1)){
var c__5525__auto___24170 = cljs.core.chunk_first(seq__23864_24169__$1);
var G__24171 = cljs.core.chunk_rest(seq__23864_24169__$1);
var G__24172 = c__5525__auto___24170;
var G__24173 = cljs.core.count(c__5525__auto___24170);
var G__24174 = (0);
seq__23864_24118 = G__24171;
chunk__23868_24119 = G__24172;
count__23869_24120 = G__24173;
i__23870_24121 = G__24174;
continue;
} else {
var node_24175 = cljs.core.first(seq__23864_24169__$1);
if(cljs.core.not(node_24175.shadow$old)){
var path_match_24176 = shadow.cljs.devtools.client.browser.match_paths(node_24175.getAttribute("href"),path);
if(cljs.core.truth_(path_match_24176)){
var new_link_24177 = (function (){var G__23907 = node_24175.cloneNode(true);
G__23907.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_24176),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__23907;
})();
(node_24175.shadow$old = true);

(new_link_24177.onload = ((function (seq__23864_24118,chunk__23868_24119,count__23869_24120,i__23870_24121,seq__23696,chunk__23698,count__23699,i__23700,new_link_24177,path_match_24176,node_24175,seq__23864_24169__$1,temp__5804__auto___24168__$1,path,seq__23696__$1,temp__5804__auto__,map__23695,map__23695__$1,msg,updates,reload_info){
return (function (e){
var seq__23908_24178 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__23910_24179 = null;
var count__23911_24180 = (0);
var i__23912_24181 = (0);
while(true){
if((i__23912_24181 < count__23911_24180)){
var map__23916_24182 = chunk__23910_24179.cljs$core$IIndexed$_nth$arity$2(null, i__23912_24181);
var map__23916_24183__$1 = cljs.core.__destructure_map(map__23916_24182);
var task_24184 = map__23916_24183__$1;
var fn_str_24185 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23916_24183__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_24186 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23916_24183__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_24187 = goog.getObjectByName(fn_str_24185,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_24186)].join(''));

(fn_obj_24187.cljs$core$IFn$_invoke$arity$2 ? fn_obj_24187.cljs$core$IFn$_invoke$arity$2(path,new_link_24177) : fn_obj_24187.call(null, path,new_link_24177));


var G__24188 = seq__23908_24178;
var G__24189 = chunk__23910_24179;
var G__24190 = count__23911_24180;
var G__24191 = (i__23912_24181 + (1));
seq__23908_24178 = G__24188;
chunk__23910_24179 = G__24189;
count__23911_24180 = G__24190;
i__23912_24181 = G__24191;
continue;
} else {
var temp__5804__auto___24192__$2 = cljs.core.seq(seq__23908_24178);
if(temp__5804__auto___24192__$2){
var seq__23908_24193__$1 = temp__5804__auto___24192__$2;
if(cljs.core.chunked_seq_QMARK_(seq__23908_24193__$1)){
var c__5525__auto___24194 = cljs.core.chunk_first(seq__23908_24193__$1);
var G__24195 = cljs.core.chunk_rest(seq__23908_24193__$1);
var G__24196 = c__5525__auto___24194;
var G__24197 = cljs.core.count(c__5525__auto___24194);
var G__24198 = (0);
seq__23908_24178 = G__24195;
chunk__23910_24179 = G__24196;
count__23911_24180 = G__24197;
i__23912_24181 = G__24198;
continue;
} else {
var map__23917_24199 = cljs.core.first(seq__23908_24193__$1);
var map__23917_24200__$1 = cljs.core.__destructure_map(map__23917_24199);
var task_24201 = map__23917_24200__$1;
var fn_str_24202 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23917_24200__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_24203 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23917_24200__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_24204 = goog.getObjectByName(fn_str_24202,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_24203)].join(''));

(fn_obj_24204.cljs$core$IFn$_invoke$arity$2 ? fn_obj_24204.cljs$core$IFn$_invoke$arity$2(path,new_link_24177) : fn_obj_24204.call(null, path,new_link_24177));


var G__24205 = cljs.core.next(seq__23908_24193__$1);
var G__24206 = null;
var G__24207 = (0);
var G__24208 = (0);
seq__23908_24178 = G__24205;
chunk__23910_24179 = G__24206;
count__23911_24180 = G__24207;
i__23912_24181 = G__24208;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_24175);
});})(seq__23864_24118,chunk__23868_24119,count__23869_24120,i__23870_24121,seq__23696,chunk__23698,count__23699,i__23700,new_link_24177,path_match_24176,node_24175,seq__23864_24169__$1,temp__5804__auto___24168__$1,path,seq__23696__$1,temp__5804__auto__,map__23695,map__23695__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_24176], 0));

goog.dom.insertSiblingAfter(new_link_24177,node_24175);


var G__24209 = cljs.core.next(seq__23864_24169__$1);
var G__24210 = null;
var G__24211 = (0);
var G__24212 = (0);
seq__23864_24118 = G__24209;
chunk__23868_24119 = G__24210;
count__23869_24120 = G__24211;
i__23870_24121 = G__24212;
continue;
} else {
var G__24213 = cljs.core.next(seq__23864_24169__$1);
var G__24214 = null;
var G__24215 = (0);
var G__24216 = (0);
seq__23864_24118 = G__24213;
chunk__23868_24119 = G__24214;
count__23869_24120 = G__24215;
i__23870_24121 = G__24216;
continue;
}
} else {
var G__24217 = cljs.core.next(seq__23864_24169__$1);
var G__24218 = null;
var G__24219 = (0);
var G__24220 = (0);
seq__23864_24118 = G__24217;
chunk__23868_24119 = G__24218;
count__23869_24120 = G__24219;
i__23870_24121 = G__24220;
continue;
}
}
} else {
}
}
break;
}


var G__24221 = cljs.core.next(seq__23696__$1);
var G__24222 = null;
var G__24223 = (0);
var G__24224 = (0);
seq__23696 = G__24221;
chunk__23698 = G__24222;
count__23699 = G__24223;
i__23700 = G__24224;
continue;
} else {
var G__24225 = cljs.core.next(seq__23696__$1);
var G__24226 = null;
var G__24227 = (0);
var G__24228 = (0);
seq__23696 = G__24225;
chunk__23698 = G__24226;
count__23699 = G__24227;
i__23700 = G__24228;
continue;
}
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.global_eval = (function shadow$cljs$devtools$client$browser$global_eval(js){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2("undefined",typeof(module))){
return eval(js);
} else {
return (0,eval)(js);;
}
});
shadow.cljs.devtools.client.browser.runtime_info = (((typeof SHADOW_CONFIG !== 'undefined'))?shadow.json.to_clj.cljs$core$IFn$_invoke$arity$1(SHADOW_CONFIG):null);
shadow.cljs.devtools.client.browser.client_info = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([shadow.cljs.devtools.client.browser.runtime_info,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"host","host",-1558485167),(cljs.core.truth_(goog.global.document)?new cljs.core.Keyword(null,"browser","browser",828191719):new cljs.core.Keyword(null,"browser-worker","browser-worker",1638998282)),new cljs.core.Keyword(null,"user-agent","user-agent",1220426212),[(cljs.core.truth_(goog.userAgent.OPERA)?"Opera":(cljs.core.truth_(goog.userAgent.product.CHROME)?"Chrome":(cljs.core.truth_(goog.userAgent.IE)?"MSIE":(cljs.core.truth_(goog.userAgent.EDGE)?"Edge":(cljs.core.truth_(goog.userAgent.GECKO)?"Firefox":(cljs.core.truth_(goog.userAgent.SAFARI)?"Safari":(cljs.core.truth_(goog.userAgent.WEBKIT)?"Webkit":null)))))))," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.VERSION)," [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.PLATFORM),"]"].join(''),new cljs.core.Keyword(null,"dom","dom",-1236537922),(!((goog.global.document == null)))], null)], 0));
if((typeof shadow !== 'undefined') && (typeof shadow.cljs !== 'undefined') && (typeof shadow.cljs.devtools !== 'undefined') && (typeof shadow.cljs.devtools.client !== 'undefined') && (typeof shadow.cljs.devtools.client.browser !== 'undefined') && (typeof shadow.cljs.devtools.client.browser.ws_was_welcome_ref !== 'undefined')){
} else {
shadow.cljs.devtools.client.browser.ws_was_welcome_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
}
if(((shadow.cljs.devtools.client.env.enabled) && ((shadow.cljs.devtools.client.env.worker_client_id > (0))))){
(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$_js_eval$arity$2 = (function (this$,code){
var this$__$1 = this;
return shadow.cljs.devtools.client.browser.global_eval(code);
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_invoke$arity$3 = (function (this$,ns,p__23918){
var map__23919 = p__23918;
var map__23919__$1 = cljs.core.__destructure_map(map__23919);
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23919__$1,new cljs.core.Keyword(null,"js","js",1768080579));
var this$__$1 = this;
return shadow.cljs.devtools.client.browser.global_eval(js);
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_init$arity$4 = (function (runtime,p__23920,done,error){
var map__23921 = p__23920;
var map__23921__$1 = cljs.core.__destructure_map(map__23921);
var repl_sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23921__$1,new cljs.core.Keyword(null,"repl-sources","repl-sources",723867535));
var runtime__$1 = this;
return shadow.cljs.devtools.client.shared.load_sources(runtime__$1,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2(shadow.cljs.devtools.client.env.src_is_loaded_QMARK_,repl_sources)),(function (sources){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null, ));
}));
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_require$arity$4 = (function (runtime,p__23922,done,error){
var map__23923 = p__23922;
var map__23923__$1 = cljs.core.__destructure_map(map__23923);
var msg = map__23923__$1;
var sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23923__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
var reload_namespaces = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23923__$1,new cljs.core.Keyword(null,"reload-namespaces","reload-namespaces",250210134));
var js_requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23923__$1,new cljs.core.Keyword(null,"js-requires","js-requires",-1311472051));
var runtime__$1 = this;
var sources_to_load = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p__23924){
var map__23925 = p__23924;
var map__23925__$1 = cljs.core.__destructure_map(map__23925);
var src = map__23925__$1;
var provides = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23925__$1,new cljs.core.Keyword(null,"provides","provides",-1634397992));
var and__5000__auto__ = shadow.cljs.devtools.client.env.src_is_loaded_QMARK_(src);
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(cljs.core.some(reload_namespaces,provides));
} else {
return and__5000__auto__;
}
}),sources));
if(cljs.core.not(cljs.core.seq(sources_to_load))){
var G__23926 = cljs.core.PersistentVector.EMPTY;
return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(G__23926) : done.call(null, G__23926));
} else {
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3(runtime__$1,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"cljs-load-sources","cljs-load-sources",-1458295962),new cljs.core.Keyword(null,"to","to",192099007),shadow.cljs.devtools.client.env.worker_client_id,new cljs.core.Keyword(null,"sources","sources",-321166424),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582)),sources_to_load)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"cljs-sources","cljs-sources",31121610),(function (p__23927){
var map__23928 = p__23927;
var map__23928__$1 = cljs.core.__destructure_map(map__23928);
var msg__$1 = map__23928__$1;
var sources__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23928__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
try{shadow.cljs.devtools.client.browser.do_js_load(sources__$1);

if(cljs.core.seq(js_requires)){
shadow.cljs.devtools.client.browser.do_js_requires(js_requires);
} else {
}

return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(sources_to_load) : done.call(null, sources_to_load));
}catch (e23929){var ex = e23929;
return (error.cljs$core$IFn$_invoke$arity$1 ? error.cljs$core$IFn$_invoke$arity$1(ex) : error.call(null, ex));
}})], null));
}
}));

shadow.cljs.devtools.client.shared.add_plugin_BANG_(new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),cljs.core.PersistentHashSet.EMPTY,(function (p__23930){
var map__23931 = p__23930;
var map__23931__$1 = cljs.core.__destructure_map(map__23931);
var env = map__23931__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23931__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var svc = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime], null);
shadow.remote.runtime.api.add_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125),(function (){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,true);

shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.env.patch_goog_BANG_();

return shadow.cljs.devtools.client.browser.devtools_msg(["#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"state-ref","state-ref",2127874952).cljs$core$IFn$_invoke$arity$1(runtime))))," ready!"].join(''));
}),new cljs.core.Keyword(null,"on-disconnect","on-disconnect",-809021814),(function (e){
if(cljs.core.truth_(cljs.core.deref(shadow.cljs.devtools.client.browser.ws_was_welcome_ref))){
shadow.cljs.devtools.client.hud.connection_error("The Websocket connection was closed!");

return cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-reconnect","on-reconnect",1239988702),(function (e){
return shadow.cljs.devtools.client.hud.connection_error("Reconnecting ...");
}),new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"access-denied","access-denied",959449406),(function (msg){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);

return shadow.cljs.devtools.client.hud.connection_error(["Stale Output! Your loaded JS was not produced by the running shadow-cljs instance."," Is the watch for this build running?"].join(''));
}),new cljs.core.Keyword(null,"cljs-asset-update","cljs-asset-update",1224093028),(function (msg){
return shadow.cljs.devtools.client.browser.handle_asset_update(msg);
}),new cljs.core.Keyword(null,"cljs-build-configure","cljs-build-configure",-2089891268),(function (msg){
return null;
}),new cljs.core.Keyword(null,"cljs-build-start","cljs-build-start",-725781241),(function (msg){
shadow.cljs.devtools.client.hud.hud_hide();

shadow.cljs.devtools.client.hud.load_start();

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-start","build-start",-959649480)));
}),new cljs.core.Keyword(null,"cljs-build-complete","cljs-build-complete",273626153),(function (msg){
var msg__$1 = shadow.cljs.devtools.client.env.add_warnings_to_info(msg);
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.hud.hud_warnings(msg__$1);

shadow.cljs.devtools.client.browser.handle_build_complete(runtime,msg__$1);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg__$1,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-complete","build-complete",-501868472)));
}),new cljs.core.Keyword(null,"cljs-build-failure","cljs-build-failure",1718154990),(function (msg){
shadow.cljs.devtools.client.hud.load_end();

shadow.cljs.devtools.client.hud.hud_error(msg);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-failure","build-failure",-2107487466)));
}),new cljs.core.Keyword("shadow.cljs.devtools.client.env","worker-notify","shadow.cljs.devtools.client.env/worker-notify",-1456820670),(function (p__23932){
var map__23933 = p__23932;
var map__23933__$1 = cljs.core.__destructure_map(map__23933);
var event_op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23933__$1,new cljs.core.Keyword(null,"event-op","event-op",200358057));
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23933__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-disconnect","client-disconnect",640227957),event_op)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(client_id,shadow.cljs.devtools.client.env.worker_client_id)))){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was stopped!");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-connect","client-connect",-1113973888),event_op)){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was restarted. Reload required!");
} else {
return null;
}
}
})], null)], null));

return svc;
}),(function (p__23934){
var map__23935 = p__23934;
var map__23935__$1 = cljs.core.__destructure_map(map__23935);
var svc = map__23935__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23935__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
return shadow.remote.runtime.api.del_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282));
}));

shadow.cljs.devtools.client.shared.init_runtime_BANG_(shadow.cljs.devtools.client.browser.client_info,shadow.cljs.devtools.client.websocket.start,shadow.cljs.devtools.client.websocket.send,shadow.cljs.devtools.client.websocket.stop);
} else {
}

//# sourceMappingURL=shadow.cljs.devtools.client.browser.js.map
