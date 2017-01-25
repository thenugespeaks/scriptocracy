Template.opportunityItem.helpers({
	ownOpp: function() {
		return this.userId == Meteor.userId();
	},
	privateOpp: function(createdByAdmin) {
		var privateOpp = false;
		if (createdByAdmin == '1'){
			privateOpp = false;
		} else {
			privateOpp = true;
		}
		return privateOpp;
	},
	domain: function() {
		var a = document.createElement('a');
		a.href = this.url;
		return a.hostname;
	},
	getAuthorPic: function(userId) {

		if (Meteor.user()){
			var pic = Meteor.users.findOne({_id: userId}).profile.image;
			if (pic) {
				return pic;
			} else return '/images/noimage.png';
		}
	},
	notOppsPage: function() {
			var routeName = Router.current().route.getName();
			if (routeName == 'opportunityPage') {
				return false;
			} else {
				return true;
			}
	},
	getSize: function() {

		var strPath = Router.current().route.path();

		console.log('strPath = ' + strPath);

		if (strPath == '/opportunities/opportunity_page_view') {
			return 'grid-inline well';
		} else {
			return 'grid-inline grid-1-6 opp-item-width well';
		}
	},
	makeTagLinks: function(tags) {

		var strLink = "";


		if (tags != null)
		{
			if (tags.length > 0)
			{
				var arrTags = tags.toString().split(",");

				for (var i in arrTags) {

					//console.log("makeTagLinks: " + tags);

				  strLink = strLink + "<span class='search-tags badge search-tag-badge'>" + arrTags[i] + "</span> ";
				}
				//console.log("Tags: " + strLink.substring(0, strLink.length-2));
				return strLink.substring(0, strLink.length-2);
			} else {

				return strLink;
			}
		}
		return strLink;


	},
	alreadyWatching: function(){

		var alreadyWatching = Opportunities.find({_id: this._id, watchers: {userId: Meteor.userId()}}).count();
		if (alreadyWatching > 0) {
			return true;
		} else {
			return false;
		}

	},
	hasScripts: function() {

		var hasScripts = MyScripts.find({userId: Meteor.userId()}).count();
		if (hasScripts > 0) {
			return true;
		} else {
			return false;
		}

	},
	getAssignedScripts: function() {

		return MyScripts.find({userId: Meteor.userId(), "opportunities.oppID": this._id}, {sort: ["deadline", "asc"]});
	},
	hasAssignedScripts: function() {

		var numScripts = MyScripts.find({userId: Meteor.userId(), "opportunities.oppID": this._id}).count();
		//console.log("hasAssigned numScripts = " + numScripts + "for opp " + this._id);

		if (numScripts > 0)
		{
			return true;
		}
		else return false;

	},
	watchClass: function() {
		var userId = Meteor.userId();

		var alreadyWatching = Opportunities.find({_id: this._id, watchers: {userId: userId}}).count();
		//console.log("watchclass oppid = " + this._id + " | count = " + alreadyWatching.count());
		//if (userId && !_.include(this.watchers.userId, userId)) {
		if (alreadyWatching > 0) {
			//return 'disabled';
			return 'badge badge-primary alreadyWatching';
		} else {
			//return 'btn -primary watchable';
			return 'badge badge-watch-unwatch';
		}

	},
	watchClassLink: function() {
		var userId = Meteor.userId();

		var alreadyWatching = Opportunities.find({_id: this._id, watchers: {userId: userId}}).count();
		//console.log("watchclass oppid = " + this._id + " | count = " + alreadyWatching.count());
		//if (userId && !_.include(this.watchers.userId, userId)) {
		if (alreadyWatching > 0) {
			//return 'disabled';
			return 'watching';
		} else {
			//return 'btn -primary watchable';
			return 'watching';
		}

	}

});

Template.opportunityItem.rendered = function(){
  // animate opportunity from previous position to new position

  var instance = this;
  var rank = instance.data._rank;
  var $this = $(this.firstNode);
  var oppHeight = 80;
  var newPosition = rank * oppHeight;

  // if element has a currentPosition (i.e. it's not the first ever render)
  if (typeof(instance.currentPosition) !== 'undefined') {
    var previousPosition = instance.currentPosition;
    // calculate difference between old position and new position and send element there
    var delta = previousPosition - newPosition;
    $this.css("top", delta + "px");
  } else {
    // it's the first ever render, so hide element
    $this.addClass("invisible");
  }
  // let it draw in the old position, then..
  Meteor.defer(function() {
    instance.currentPosition = newPosition;
    // bring element back to its new original position
    $this.css("top",  "0px").removeClass("invisible");
  });
  return true;
};

Template.opportunityItem.events({
	'click .watchable': function(e) {
		e.preventDefault();
		var mode = $(e.target).attr("class");
		console.log("watchable click: " + mode);
		Meteor.call('watchOpp', this._id, mode);
		return true;
	},
	'click .blacklist-close': function(e) {
		e.preventDefault();

		var mode = $(e.target).attr("class");
		console.log("blacklist click: " + mode);
		Meteor.call('oppBlacklist', Meteor.userId(), this._id, this.title);
		return true;
	},
	'click .assign-script-link': function(e) {
		e.preventDefault();
		console.log("assign-script-link click id" + this._id);

		$('input[id=hdnOppID]').val(this._id);
		return true;

	},
	'click .opp-detail-link': function(e) {
		e.preventDefault();
		Session.set('oppDetailId', this._id);
		//$('input[id=hdnActorID]').val(this._id);
		return true;

	},
	'click .opp-edit-link-index-pg': function(e) {
		e.preventDefault();
		Session.set('oppEditId', this._id);
		//$('input[id=hdnActorID]').val(this._id);
		return true;
	}
});
