goog.provide('ticket_system.core');
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("db","set","db/set",304605756),(function (db,p__23636){
var vec__23638 = p__23636;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23638,(0),null);
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23638,(1),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23638,(2),null);
return cljs.core.assoc_in(db,path,value);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"initialize-db","initialize-db",230998432),(function (_,___$1){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"db","db",993250759),ticket_system.db.default_db], null);
}));
ticket_system.core.current_page = (function ticket_system$core$current_page(){
var page = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"current-page","current-page",-101294180)], null)));
var logged_in_QMARK_ = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("auth","logged-in?","auth/logged-in?",-658510681)], null)));
if(((cljs.core.not(logged_in_QMARK_)) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(page,new cljs.core.Keyword(null,"login","login",55217519))))){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.login.login_page], null);
} else {
var G__23644 = page;
var G__23644__$1 = (((G__23644 instanceof cljs.core.Keyword))?G__23644.fqn:null);
switch (G__23644__$1) {
case "login":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.login.login_page], null);

break;
case "dashboard":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.dashboard.dashboard_page], null);

break;
case "tickets":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.tickets.tickets_list_page], null);

break;
case "ticket-create":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.tickets.ticket_create_page], null);

break;
case "ticket-detail":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.tickets.ticket_detail_page], null);

break;
case "contacts":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.contacts.contacts_page], null);

break;
case "contact-create":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.contacts.contacts_page], null);

break;
case "admin":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.admin.admin_page], null);

break;
case "admin-users":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.admin.admin_page], null);

break;
default:
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.dashboard.dashboard_page], null);

}
}
});
ticket_system.core.app = (function ticket_system$core$app(){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.core.current_page], null);
});
ticket_system.core.mount_root = (function ticket_system$core$mount_root(){
re_frame.core.clear_subscription_cache_BANG_();

return reagent.dom.render.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.core.app], null),document.getElementById("app"));
});
ticket_system.core.init_BANG_ = (function ticket_system$core$init_BANG_(){
re_frame.core.dispatch_sync(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"initialize-db","initialize-db",230998432)], null));

var temp__5804__auto___23657 = localStorage.getItem("auth");
if(cljs.core.truth_(temp__5804__auto___23657)){
var auth_str_23658 = temp__5804__auto___23657;
try{var auth_data_23659 = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(JSON.parse(auth_str_23658),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
re_frame.core.dispatch(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("auth","restore","auth/restore",264248480),auth_data_23659], null));
}catch (e23653){var _e_23660 = e23653;
}} else {
}

ticket_system.routes.start_BANG_();

return ticket_system.core.mount_root();
});

//# sourceMappingURL=ticket_system.core.js.map
