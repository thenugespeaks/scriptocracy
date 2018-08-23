Template.actorItem.helpers({
	ownActor: function() {
		var ownActor
		var userEmail = Meteor.users.findOne({_id: Meteor.userId()});
		var invitation = Invitations.findOne({invitationHost: this.ownerId, email: userEmail.emails[0].address});

		if (this.ownerId == Meteor.userId() || this.createdBy == Meteor.userId() || this.ownerId == invitation.invitationHost){
			ownActor = true;
		}
		else {
			ownActor = false;
		}
		return ownActor;
	},
	getSize: function() {

		var strPath = Router.current().route.path();

		if (strPath == '/actors/actors_page') {
			return 'grid-inline well';
		} else {
			return 'grid-inline grid-1-6 well';
		}
	},
	getCreatedBy: function () {
		var creatorId = null;

		if (this.createdBy == null){
			creatorId = this.ownerId;
		} else {
			creatorId = this.createdBy;
		}
		return Meteor.users.findOne({_id: creatorId}).profile.name;
	},
	getCreatedByPic: function(userId) {

		var creatorId = null;

		if (this.createdBy == null){
			creatorId = this.ownerId;
		} else {
			creatorId = this.createdBy;
		}

		var pic = Meteor.users.findOne({_id: creatorId}).profile.image;
		if (pic) {
			return pic;
		} else return '/images/noimage.png';

	},
	getAdditionalHeadshots: function(){

    var actorId = this._id;
		var strHeadshotsHTML = '';

    var colActors = Actors.find({_id: actorId});
    var actor = colActors.fetch();

    var images = actor[0].profile.image;

		if(Array.isArray(images)){
			if(images.length > 1){
				for (var i = 0; i < images.length; i++) {
		      strHeadshotsHTML = strHeadshotsHTML + '<a href="#" id="'+images[i].url+'" class="image-additional-headshots">';
		      strHeadshotsHTML = strHeadshotsHTML + '<img height="75px" class="cover-xs headshot-thumbbnail" src="'+images[i].url+'"></a>';
		    }
			}
		}
		return new Handlebars.SafeString(strHeadshotsHTML);
	},
	getUnionStatus: function() {
		var arrUnionStatus = [];
		if(this.isSAGAFTRA == 'SAG-AFTRA'){
			arrUnionStatus.push(this.isSAGAFTRA);
		}
		if (this.isEquity == 'Equity'){
			arrUnionStatus.push(this.isEquity);
		}
		return arrUnionStatus.join(', ').toString();
	},
	getProfilePicture: function() {

	//	Session.set('actorId', this._id);
	var colActors = Actors.find({_id: this._id});
    var pic = colActors.fetch();

    if (pic) {

			//center the image
    var imgH = $("#profile-picture").height();
    var imgW = $("#profile-picture").width();
    if(imgW > imgH) {
        $(".container img").css("height", "100%");
        var conWidth = $(".container").width();
        var imgWidth = $(".container img").width();
        var gap = (imgWidth - conWidth)/2;
        $(".container img").css("margin-left", -gap);
    } else {
        $(".container img").css("width", "100%");
        var conHeight = $(".container").height();
        var imgHeight = $(".container img").height();
        var gap = (imgHeight - conHeight)/2;
        $(".container img").css("margin-top", -gap);
    }
		if (pic[0].profile.image != null){
			if (Array.isArray(pic[0].profile.image)){
				return pic[0].profile.image[0].url;
			} else {
				return pic[0].profile.image;
			}

		} else {
			return '/images/noimage.png';
		}

    } else return '/images/noimage.png';
  },
	domain: function() {
		var a = document.createElement('a');
		a.href = this.url;
		return a.hostname;
	},
	notOppsPage: function() {
			var routeName = Router.current().route.getName();
			if (routeName == 'actorPage') {
				return false;
			} else {
				return true;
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

				  strLink = strLink + "<a href='#' class='search-tags'><span class='badge badge-default search-tag-badge'>" + arrTags[i] + "</span></a>";
				}
				//console.log("Tags: " + strLink.substring(0, strLink.length-2));
				//return strLink.substring(0, strLink.length-2);
				return strLink;
			} else {

				return strLink;
			}
		}
		return strLink;


	},
	alreadyWatching: function(){

		var alreadyWatching = Actors.find({_id: this._id, watchers: {userId: Meteor.userId()}}).count();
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

		var assignedScripts = ActorRoles.find({userID: Meteor.userId(), actorID: this._id},{fields: {scriptID: 1}}).fetch();
		var arrDistinctScriptIDs = null;
		var scriptTitle = '';
		var assignedScriptsDiv = '';

		if (assignedScripts.length > 0){

			arrDistinctScriptIDs = eliminateDupeScriptIds(assignedScripts);

			for (i=0; i< arrDistinctScriptIDs.length; i++){
				if (arrDistinctScriptIDs[i] != null && arrDistinctScriptIDs[i] != "null"){
					scriptTitle = MyScripts.findOne({_id: arrDistinctScriptIDs[i]}).title;
					assignedScriptsDiv = assignedScriptsDiv + '<a href="/myscripts/casting/roles/'+arrDistinctScriptIDs[i]+'"><span class="badge badge-warning badge-script">'+scriptTitle+'</span></a>';
				}
			}
		};
		return new Handlebars.SafeString(assignedScriptsDiv);
	},
	hasAssignedScripts: function() {

		//var numScripts = MyScripts.find({userId: Meteor.userId(), "actors.actorID": this._id}).count();

		var numScripts = ActorRoles.find({userID: Meteor.userId(), actorID: this._id}).count();
		//console.log("hasAssigned numScripts = " + numScripts + "for actor " + this._id);

		if (numScripts > 0)
		{
			return true;
		}
		else return false;

	},
	watchClass: function() {
		var userId = Meteor.userId();

		var alreadyWatching = Actors.find({_id: this._id, watchers: {userId: userId}}).count();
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

		var alreadyWatching = Actors.find({_id: this._id, watchers: {userId: userId}}).count();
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

Template.actorItem.rendered = function(){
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

Template.actorItem.events({
	'click .watchable': function(e) {
		e.preventDefault();
		var mode = $(e.target).attr("class");

		Meteor.call('watchActor', this._id, mode);
		return true;
	},
	'click .blacklist': function(e) {
		e.preventDefault();

		var mode = $(e.target).attr("class");

		Meteor.call('oppBlacklist', Meteor.userId(), this._id, this.title);
		return true;
	},
	'click .search-tags': function(e) {
		e.preventDefault();

		var searchText = $(e.target).text();
		//Router.go('searchBarOpportunities', {_id: "Tags: " + searchText});
		Router.current().searchTags(searchText);
	},
	'click .assign-script-link': function(e) {
		e.preventDefault();

		$('input[id=hdnActorID]').val(this._id);
		return true;

	},
	'click .actor-detail-link-index-pg': function(e) {
		e.preventDefault();
		Session.set('actorDetailId', this._id);
		return true;

	},
	'click .actor-edit-link-index-pg': function(e) {
		e.preventDefault();
		Session.set('actorDetailId', this._id);
		return true;

	}


});
