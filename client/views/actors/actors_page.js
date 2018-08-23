Template.actorsPage.helpers({

	comments: function() {
		return Comments.find({id: this._id});
	},
	getOppDescription: function() {

		return Opportunities.find({_id: this._id}, {message: 1});
	},
	getAssignedScripts: function() {
		console.log("getAssignedScripts oppid = " + this._id);
		return MyScripts.find({userId: Meteor.userId(), "opportunities.oppID": this._id});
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
	hasAssignedScripts: function() {

		var numScripts = MyScripts.find({userId: Meteor.userId(), "opportunities.oppID": this._id}).count();
		//console.log("hasAssigned numScripts = " + numScripts + "for opp " + this._id);

		if (numScripts > 0)
		{
			return true;
		}
		else return false;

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
	getProfilePicture: function() {

	//	Session.set('actorId', this._id);
		var colActors = Actors.find({_id: this._id});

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
	getVideoReels: function () {

		var actorId = this._id;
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
	getScriptList: function(){
    console.log("getScriptList for user " + Meteor.userId());
    console.log("getScriptList count " + MyScripts.find({userId: Meteor.userId()}).count());
    return MyScripts.find({userId: Meteor.userId()});
  },
	getSuggestedOpportunities: function(oppCategory) {

		console.log("suggestedopps category = " + oppCategory);

		if (Meteor.userId() == null){
			//if no on is logged in, only show public opps
			console.log("getSuggestedOpportunities no one logged in userid = " + Meteor.userId());
			return Opportunities.find({category: oppCategory, deadline: {$gte: new Date()}, _id: {$ne: this._id}, createdByAdmin: '1'}, {sort: ["deadline", "asc"], limit: 5});

		} else {
			//otherwise show user/public opps
			console.log("getSuggestedOpportunities logged in userid = " + Meteor.userId() + "opp id should not display = " + this._id);
			return Opportunities.find({category: oppCategory, deadline: {$gte: new Date()}, _id: {$ne: this._id}}, { $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}, {sort: ["deadline", "asc"], limit: 5});
		}

		//return Opportunities.find({category: oppCategory, deadline: {$gte: new Date()}, _id: {$ne: this._id}}, {sort: ["deadline", "asc"], limit: 5});



	},
	getTrendingOpps: function() {

		//return Opportunities.find({deadline: {"$gt": new Date()}}, {sort: [["watches", "desc"], ["commentsCount", "desc"]]});
		//return Opportunities.find({deadline: {"$gte": new Date()}}, {sort: [["watches", "desc"], ["commentsCount", "desc"]], limit: 5});
		return Opportunities.find({ $and: [{ deadline: {$gte: new Date()}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}] }, {sort: [["watches", "desc"], ["commentsCount", "desc"]], limit: 5});
	},
	getCurrentRoles: function(){
  	  var scriptId = Session.get('selectedScriptId');
  	  if (scriptId){
  		if (scriptId != -1) {
  		  return ScriptRoles.find({scriptID: scriptId});
  		}
  	  } else {
  		Session.set('selectedScriptId','-1');
  		return false;
  	  }
    }
});

Template.actorsPage.events = {
	'shown.bs.modal #modal-assign-script': function(e){
		//reset select item to default
		$("#script-list-multi option:selected").prop("selected", false);
		$("#script-list-multi option:first").prop("selected", "selected");
		Session.set('chkRoleIds', null);
		Session.set('selectedScriptId','-1');
	},
	'change select': function(e) {
  	var scriptId = $( "#script-list-multi" ).val();
      Session.set('chkRoleIds', '-1');

      if (scriptId) {
        if (scriptId != -1) {
          Session.set('selectedScriptId',scriptId);
          //var temp = getCurrentRolesHelper();
          return true;
          }
        }
       else {
        Session.set('selectedScriptId','-1');
        return false;
      }

  	},
	'change #chkRole': function(e) {
        e.preventDefault();
        var chkRoleIds = Session.get('chkRoleIds') + ',' + e.target.value;
        Session.set('chkRoleIds', chkRoleIds);
    },
    'click .savebttn': function(e) {
      e.preventDefault();
      var selScriptId = $('#script-list-multi option:selected').val();
      var actorID = $('input[id=hdnActorID]').attr('value');
      var chkRoleIds = Session.get('chkRoleIds')

      chkRoleIds = chkRoleIds.substr(3, chkRoleIds.length);

      Meteor.call('assignActor', selScriptId, actorID, chkRoleIds);
      Session.set('chkRoleIds', '-1');
      Session.set('selectedScriptId','-1');
      //now close the dialog box
      $('#modal-assign-script').modal("hide");
      return true;
    },
	'click .assign-script-link': function(e) {
		e.preventDefault();
		console.log("assign-script-link click id" + this._id);

		$('input[id=hdnOppID]').val(this._id);
		return true;

	},
	'click .image-additional-headshots': function(e) {
		e.preventDefault();
		var headshotUrl = $(e.target).context.parentNode.id;

    //update profile picture
    $('#profile-picture-modal').attr("src", headshotUrl);
	},
	'click #actor-page-nonmodal-tabs a': function (e) {
    e.preventDefault();
    $("#actor-page-nonmodal-tabs > .active").next("li").find("a").tab("show");
    var selTab = e.target.parentNode.id;

    if (selTab == 'tab-main-nonmodal-info'){
      //$('#main-info').attr("class", "active");
      $('#main-actors-page-info').show();
      $('#div-actors-page-video-reel').hide();
      $('#div-actors-page-notes').hide();
    } else if (selTab == 'tab-video-reel'){
      //$('#special-skills-info').attr("class", "active");
      $('#main-actors-page-info').hide();
      $('#div-actors-page-video-reel').show();
      $('#div-actors-page-notes').hide();
    } else if (selTab == 'tab-notes'){
      //$('#ethnicity-info').attr("class", "active");
      $('#main-actors-page-info').hide();
      $('#div-actors-page-video-reel').hide();
      $('#div-actors-page-notes').show();
    }
     else {
      return true;
    }

  }


};
