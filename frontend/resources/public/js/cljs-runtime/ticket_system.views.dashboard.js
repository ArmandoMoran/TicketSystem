goog.provide('ticket_system.views.dashboard');
ticket_system.views.dashboard.stat_card = (function ticket_system$views$dashboard$stat_card(var_args){
var args__5732__auto__ = [];
var len__5726__auto___23389 = arguments.length;
var i__5727__auto___23390 = (0);
while(true){
if((i__5727__auto___23390 < len__5726__auto___23389)){
args__5732__auto__.push((arguments[i__5727__auto___23390]));

var G__23392 = (i__5727__auto___23390 + (1));
i__5727__auto___23390 = G__23392;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((2) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((2)),(0),null)):null);
return ticket_system.views.dashboard.stat_card.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5733__auto__);
});

(ticket_system.views.dashboard.stat_card.cljs$core$IFn$_invoke$arity$variadic = (function (label,value,p__23330){
var vec__23332 = p__23330;
var color = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23332,(0),null);
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.stat-card","div.stat-card",-1315972816),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.stat-value","div.stat-value",1336227416),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),(cljs.core.truth_(color)?new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"color","color",1011675173),color], null):null)], null),(function (){var or__5002__auto__ = value;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "\u2014";
}
})()], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.stat-label","div.stat-label",-720687688),label], null)], null);
}));

(ticket_system.views.dashboard.stat_card.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(ticket_system.views.dashboard.stat_card.cljs$lang$applyTo = (function (seq23310){
var G__23311 = cljs.core.first(seq23310);
var seq23310__$1 = cljs.core.next(seq23310);
var G__23312 = cljs.core.first(seq23310__$1);
var seq23310__$2 = cljs.core.next(seq23310__$1);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__23311,G__23312,seq23310__$2);
}));

ticket_system.views.dashboard.dashboard_page = (function ticket_system$views$dashboard$dashboard_page(){
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("dashboard","fetch","dashboard/fetch",36514704)], null));

return (function (){
var data = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("dashboard","data","dashboard/data",-1279866197)], null)));
var loading_QMARK_ = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("dashboard","loading?","dashboard/loading?",-1356735835)], null)));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.common.layout,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"margin-bottom","margin-bottom",388334941),"1.5rem"], null)], null),"Dashboard"], null),(cljs.core.truth_(loading_QMARK_)?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.common.loading], null):(cljs.core.truth_(data)?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"<>","<>",1280186386),new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.stats-grid","div.stats-grid",456561578),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.dashboard.stat_card,"New",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(data,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tickets-by-status","tickets-by-status",-1476860804),"new"], null)),"#2563eb"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.dashboard.stat_card,"Open",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(data,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tickets-by-status","tickets-by-status",-1476860804),"open"], null)),"#d97706"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.dashboard.stat_card,"Pending",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(data,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tickets-by-status","tickets-by-status",-1476860804),"pending"], null)),"#9d174d"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.dashboard.stat_card,"Resolved",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(data,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tickets-by-status","tickets-by-status",-1476860804),"resolved"], null)),"#16a34a"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.dashboard.stat_card,"Closed",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(data,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tickets-by-status","tickets-by-status",-1476860804),"closed"], null)),"#6b7280"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.dashboard.stat_card,"Overdue SLA",new cljs.core.Keyword(null,"overdue-sla-count","overdue-sla-count",1710054671).cljs$core$IFn$_invoke$arity$1(data),"#dc2626"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.dashboard.stat_card,"Avg Resolution (hrs)",(function (){var temp__5804__auto__ = new cljs.core.Keyword(null,"avg-resolution-hours","avg-resolution-hours",-511531664).cljs$core$IFn$_invoke$arity$1(data);
if(cljs.core.truth_(temp__5804__auto__)){
var h = temp__5804__auto__;
return h.toFixed((1));
} else {
return null;
}
})()], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.card","div.card",-459317104),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.card-header","div.card-header",1547492121),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3.card-title","h3.card-title",-1840819568),"By Priority"], null)], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.stats-grid","div.stats-grid",456561578),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.dashboard.stat_card,"Low",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(data,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tickets-by-priority","tickets-by-priority",1690898907),"low"], null)),"#16a34a"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.dashboard.stat_card,"Medium",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(data,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tickets-by-priority","tickets-by-priority",1690898907),"medium"], null)),"#d97706"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.dashboard.stat_card,"High",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(data,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tickets-by-priority","tickets-by-priority",1690898907),"high"], null)),"#ea580c"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.dashboard.stat_card,"Urgent",cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(data,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tickets-by-priority","tickets-by-priority",1690898907),"urgent"], null)),"#dc2626"], null)], null)], null),((cljs.core.seq(new cljs.core.Keyword(null,"tickets-by-agent","tickets-by-agent",1181503497).cljs$core$IFn$_invoke$arity$1(data)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.card","div.card",-459317104),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.card-header","div.card-header",1547492121),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3.card-title","h3.card-title",-1840819568),"Agent Workload"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.table-wrap","div.table-wrap",-383553104),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"table","table",-564943036),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"thead","thead",-291875296),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tr","tr",-1424774646),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"th","th",-545608566),"Agent"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"th","th",-545608566),"Open Tickets"], null)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tbody","tbody",-80678300),(function (){var iter__5480__auto__ = (function ticket_system$views$dashboard$dashboard_page_$_iter__23363(s__23364){
return (new cljs.core.LazySeq(null,(function (){
var s__23364__$1 = s__23364;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__23364__$1);
if(temp__5804__auto__){
var s__23364__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__23364__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__23364__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__23366 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__23365 = (0);
while(true){
if((i__23365 < size__5479__auto__)){
var agent = cljs.core._nth(c__5478__auto__,i__23365);
cljs.core.chunk_append(b__23366,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tr","tr",-1424774646),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"td","td",1479933353),new cljs.core.Keyword(null,"agent-name","agent-name",-916187942).cljs$core$IFn$_invoke$arity$1(agent)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"td","td",1479933353),new cljs.core.Keyword(null,"count","count",2139924085).cljs$core$IFn$_invoke$arity$1(agent)], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"agent-name","agent-name",-916187942).cljs$core$IFn$_invoke$arity$1(agent)], null)));

var G__23405 = (i__23365 + (1));
i__23365 = G__23405;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__23366),ticket_system$views$dashboard$dashboard_page_$_iter__23363(cljs.core.chunk_rest(s__23364__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__23366),null);
}
} else {
var agent = cljs.core.first(s__23364__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tr","tr",-1424774646),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"td","td",1479933353),new cljs.core.Keyword(null,"agent-name","agent-name",-916187942).cljs$core$IFn$_invoke$arity$1(agent)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"td","td",1479933353),new cljs.core.Keyword(null,"count","count",2139924085).cljs$core$IFn$_invoke$arity$1(agent)], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"agent-name","agent-name",-916187942).cljs$core$IFn$_invoke$arity$1(agent)], null)),ticket_system$views$dashboard$dashboard_page_$_iter__23363(cljs.core.rest(s__23364__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"tickets-by-agent","tickets-by-agent",1181503497).cljs$core$IFn$_invoke$arity$1(data));
})()], null)], null)], null)], null):null)], null):null))], null);
});
});

//# sourceMappingURL=ticket_system.views.dashboard.js.map
