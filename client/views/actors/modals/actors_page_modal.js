
Template.actorsPageModal.helpers({

	comments: function() {

		var CommentsFiltered = new Mongo.Collection(null);

		Comments.find({id: this._id}).forEach(function(obj){

			//get all comments that match this user id
			if(obj.userId == Meteor.userId()){
				CommentsFiltered.insert(
				{
					_id: obj._id,
					body: obj.body,
					id: obj.id,
					userId: obj.userId,
					author: obj.author,
					submitted: obj.submitted,
					commentType: obj.commentType,
					isPrivate: obj.isPrivate

				});
			} else {
				//if userid does not match, only get comments wheree isPrivate != false
				if (!obj.isPrivate){
					CommentsFiltered.insert(
					{
						_id: obj._id,
						body: obj.body,
						id: obj.id,
						userId: obj.userId,
						author: obj.author,
						submitted: obj.submitted,
						commentType: obj.commentType,
						isPrivate: obj.isPrivate
					});
				}
			}
		});

		return CommentsFiltered.find({},{sort: ["submitted", "asc"]});
	},
	restyleModal: function() {
		$('.modal-footer').css({'border-top':'0px'});

	},
	getWatcherPic: function(userId) {

		if (Meteor.user()){
			var pic = Meteor.users.findOne({_id: userId}).profile.image;
			if (pic) {
				return pic;
			} else return '/images/noimage.png';
		}
	},
	getVideoReels: function () {

		var actorId = Session.get('actorDetailId')
		var strHeadshotsHTML = '';

    var colActors = Actors.find({_id: actorId});
		var actor = colActors.fetch();

		var videoReel1 = actor[0].VideoReel1;
		var videoReel2 = actor[0].VideoReel2;
		var videoReel3 = actor[0].VideoReel3;
		var strVideo1 = "";
		var strVideo2 = ""
		var strVideo3 = "";


  	if (videoReel1 != undefined && videoReel1 != ""){
			strVideo1 = getVideoEmbedHtml(videoReel1);
		} else {
			return 'No videos submitted';
		}

		if (videoReel2 != undefined && videoReel2 != ""){
			strVideo2 = getVideoEmbedHtml(videoReel2);
		}

		if (videoReel3 != undefined && videoReel3 != ""){
			strVideo3 = getVideoEmbedHtml(videoReel3);
		}

		var strHtml = '<div style="display: inline-block;"><br>' + strVideo1 + strVideo2 + strVideo3 + '</div>';

		return new Handlebars.SafeString(strHtml);

	},
	getWatcherName: function(userId){
		var watcherName = Meteor.users.findOne({_id: userId});

		if (watcherName != undefined){
			return watcherName.profile.name;;
		} else {
			return "";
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

    var actorId = Session.get('actorDetailId')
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
	getSimilarActors: function(){

		var strHeadshotsHTML = '';
		var ageMin = this.AgeRangeMin.toString();
		var ageMax = this.AgeRangeMax.toString();

		// var colActors = Actors.find({
		// 	Gender: this.Gender,
		// 	EthnicRegion: {$in: this.EthnicRegion},
		// 	_id: {$ne: this._id}
		// },
		// {$and: [
		// 	{AgeRangeMin: {$gte: ageMin}},
		// 	{AgeRangeMax: {$lte: ageMax}}
        //                 ]},
		// {
		// 	limit: 5
		// });

		var colActors = Actors.find({
			Gender: {$in: this.Gender},
			EthnicRegion: {$in: this.EthnicRegion},
			AgeRangeMin: {$gte: this.AgeRangeMin},
			AgeRangeMax: {$lte: this.AgeRangeMax},
			_id: {$ne: this._id}
		},
		{
			limit: 5
		}).forEach(function(obj){
				var images = obj.profile.image;
				if(Array.isArray(images)){
					 console.log('first image is: ' + images[0].url);
					 strHeadshotsHTML = strHeadshotsHTML + '<a href="#" id="'+obj._id+'" class="image-related">';
			     strHeadshotsHTML = strHeadshotsHTML + '<img height="75px" class="cover-xs" src="'+images[0].url+'"></a>';

				} else {
					console.log('image is: ' + profile.image);
					strHeadshotsHTML = strHeadshotsHTML + '<a href="#" id="'+obj._id+'" class="image-related">';
					strHeadshotsHTML = strHeadshotsHTML + '<img height="75px" class="cover-xs" src="'+profile.image+'"></a>';
				}

		});

		//need to check each actor image is Array
		//if array, process differently
		//var actor = colActors.fetch();



    // for (var i = 0; i < images.length; i++) {
    //   strHeadshotsHTML = strHeadshotsHTML + '<a href="#" id="'+images[i].url+'" class="image-additional-headshots">';
    //   strHeadshotsHTML = strHeadshotsHTML + '<img height="75px" class="cover-xs" src="'+images[i].url+'"></a>';
    // }

    return new Handlebars.SafeString(strHeadshotsHTML);

		//return colActors;
	},
	ownActor: function() {
		return this.userId == Meteor.userId();
	},
	getActorCollection: function() {
		var actorDetailId = Session.get("actorDetailId");
		return Actors.find({_id: actorDetailId});
	},
	getOppDescription: function() {

		return Opportunities.find({_id: this._id}, {message: 1});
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
	/*
	getAssignedScripts: function() {
		console.log("getAssignedScripts oppid = " + this._id);
		return MyScripts.find({userId: Meteor.userId(), "opportunities.oppID": this._id});
	},*/
	hasAssignedScripts: function() {

		var numScripts = ActorRoles.find({userID: Meteor.userId(), actorID: this._id}).count();
		//console.log("hasAssigned numScripts = " + numScripts + "for opp " + this._id);

		if (numScripts > 0)
		{
			return true;
		}
		else return false;

	},
	getScriptList: function(){
    // console.log("getScriptList for user " + Meteor.userId());
    // console.log("getScriptList count " + MyScripts.find({userId: Meteor.userId()}).count());
    return MyScripts.find({userId: Meteor.userId()});
  },
	getSuggestedOpportunities: function(oppCategory) {


		if (Meteor.userId() == null){
			//if no on is logged in, only show public opps
			return Opportunities.find({category: oppCategory, deadline: {$gte: new Date()}, _id: {$ne: this._id}, createdByAdmin: '1'}, {sort: ["deadline", "asc"], limit: 5});

		} else {
			//otherwise show user/public opps
			return Opportunities.find({category: oppCategory, deadline: {$gte: new Date()}, _id: {$ne: this._id}}, { $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}, {sort: ["deadline", "asc"], limit: 5});
		}

		//return Opportunities.find({category: oppCategory, deadline: {$gte: new Date()}, _id: {$ne: this._id}}, {sort: ["deadline", "asc"], limit: 5});

	},
	getTrendingOpps: function() {

		//return Opportunities.find({deadline: {"$gt": new Date()}}, {sort: [["watches", "desc"], ["commentsCount", "desc"]]});
		//return Opportunities.find({deadline: {"$gte": new Date()}}, {sort: [["watches", "desc"], ["commentsCount", "desc"]], limit: 5});
		return Opportunities.find({ $and: [{ deadline: {$gte: new Date()}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}] }, {sort: [["watches", "desc"], ["commentsCount", "desc"]], limit: 5});
	},
	ownActor: function() {

		return this.ownerId == Meteor.userId();
	},
	getSize: function() {

		var strPath = Router.current().route.path();

		if (strPath == '/actors/actors_page') {
			return 'grid-inline well';
		} else {
			return 'grid-inline grid-1-4 well';
		}
	},
	getProfilePicture: function() {

	//	Session.set('actorId', this._id);
		var colActors = Actors.find({_id: Session.get('actorDetailId')});

    var pic = colActors.fetch();

    if (pic) {

			//center the image
    var imgH = $("#profile-picture-modal").height();
    var imgW = $("#profile-picture-modal").width();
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
		if (Array.isArray(pic[0].profile.image)){
			return pic[0].profile.image[0].url;
		} else {
			return pic[0].profile.image;
		}

      //return pic[0].profile.image;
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

				  //strLink = strLink + "<a href='#' class='search-tags'><span class='badge badge-default search-tag-badge'>" + arrTags[i] + "</span></a>";
				  strLink = strLink + "<span class='badge badge-default search-tag-badge'>" + arrTags[i] + "</span>";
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

		var alreadyWatching = Actors.find({_id: Session.get('actorDetailId'), watchers: {userId: Meteor.userId()}}).count();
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

		return MyScripts.find({userId: Meteor.userId(), "actors.actorID": this._id}, {sort: ["actorStatus", "asc"]});
	},
	hasAssignedScripts: function() {

		var numScripts = MyScripts.find({userId: Meteor.userId(), "actors.actorID": this._id}).count();
		//console.log("hasAssigned numScripts = " + numScripts + "for actor " + this._id);

		if (numScripts > 0)
		{
			return true;
		}
		else return false;

	},
	watchClass: function() {
		var userId = Meteor.userId();

		var alreadyWatching = Actors.find({_id: Session.get('actorDetailId'), watchers: {userId: userId}}).count();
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
	initToolTips: function(){
		Meteor.defer(function() {
			$('[data-toggle="tooltip"]').tooltip();
		});
	},
	watchClassLink: function() {
		var userId = Meteor.userId();

		var alreadyWatching = Actors.find({_id: Session.get('actorDetailId'), watchers: {userId: userId}}).count();

		if (alreadyWatching > 0) {
			//return 'disabled';
			return 'watching';
		} else {
			//return 'btn -primary watchable';
			return 'watching';
		}

	}
}

);

Template.actorsPageModal.events = {

	'click .savebttn': function(e) {
		e.preventDefault();
		var selScriptId = $('#script-list-multi option:selected').val();
		var oppID = $('input[id=hdnOppID]').attr('value');

		Meteor.call('assignOpportunity', selScriptId, oppID);
		//now close the dialog box
		$('#modal-assign-script').modal("hide");

		return true;
	},
	'click .assign-script-link': function(e) {
		e.preventDefault();

		$('input[id=hdnOppID]').val(this._id);
		return true;

	},
	'click .watchable': function(e) {
		e.preventDefault();
		var mode = $(e.target).attr("class");

		Meteor.call('watchActor', Session.get('actorDetailId'), mode);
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
	'click .image-related': function(e) {
		e.preventDefault();
		var actorId = $(e.target).context.parentNode.id;
		Session.set('actorDetailId', actorId);


	},
	'click .image-additional-headshots': function(e) {
		e.preventDefault();
		var headshotUrl = $(e.target).context.parentNode.id;

    //update profile picture
    $('#profile-picture-modal').attr("src", headshotUrl);
	},
	'click #actor-page-tabs a': function (e) {
    e.preventDefault();
    $("#actor-page-tabs > .active").next("li").find("a").tab("show");
    var selTab = e.target.parentNode.id;

    if (selTab == 'tab-main-info'){
      //$('#main-info').attr("class", "active");
      $('#main-page-info').show();
      $('#div-page-video-reel').hide();
      $('#div-page-notes').hide();
    } else if (selTab == 'tab-video-reel'){
      //$('#special-skills-info').attr("class", "active");
      $('#main-page-info').hide();
      $('#div-page-video-reel').show();
      $('#div-page-notes').hide();
    } else if (selTab == 'tab-notes'){
      //$('#ethnicity-info').attr("class", "active");
      $('#main-page-info').hide();
      $('#div-page-video-reel').hide();
      $('#div-page-notes').show();
    }
     else {
      return true;
    }

  }


};
