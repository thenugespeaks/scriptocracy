
Template.opportunityPageModal.helpers({
	resizeModal: function() {
		$('.modal-lg').width('95%');
		$('.modal-footer').css({'border-top':'0px'});

	},
	ownOppModal: function() {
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
	oppDetails: function() {
		return Opportunities.find({_id: Session.get('oppDetailId')});
	},
	domain: function() {
		var a = document.createElement('a');
		a.href = this.url;
		return a.hostname;
	},
	getAuthorPic: function(userId) {

		if (Meteor.user()){
			//var pic = Meteor.users.findOne({_id: userId}).profile.image;
			var pic = Meteor.users.findOne({_id: userId});
			if (pic != undefined){
				return pic.profile.image;
			} else {
				return '/images/noimage.png';
			}
		}
	},
	getWatcherName: function(userId){
		var watcherName = Meteor.users.findOne({_id: userId});

		if (watcherName != undefined){
			return watcherName.profile.name;;
		} else {
			return "";
		}
	
	},
	getOppNameHeader: function(title){

		 //var oppName = Opportunities.findOne({_id: Session.get('oppDetailId')});
		 var strOppHeader = '';

		 if(oppName.userId == Meteor.userId()){
			 strOppHeader = strOppHeader + '<span class="glyphicon glyphicon-eye-close opp-content-large" data-toggle="tooltip" title="visible only to you" style="color: #B41111; padding: 2px;"></span><a href="#opp-edit-link" class="opp-edit-link">'+title+' | Edit</a>';
		 } else {
			 strOppHeader = strOppHeader + '<span class="glyphicon glyphicon-globe" style="padding: 2px;"></span><a data-toggle="modal" href="#modal-opp-detail">' + title + '</a>';
		 }
			return strOppHeader;
	},
	comments: function() {
		return Comments.find({id: this._id});
	},
	getOppDescription: function() {

		return Opportunities.find({_id: this._id}, {message: 1});
	},
	alreadyWatching: function(){

		var alreadyWatching = Opportunities.find({_id: this._id, watchers: {userId: Meteor.userId()}}).count();
		if (alreadyWatching > 0) {
			return true;
		} else {
			return false;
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

				  strLink = strLink + "<span class='search-tags badge badge-default search-tag-badge'>" + arrTags[i] + "</span> ";
				}
				//console.log("Tags: " + strLink.substring(0, strLink.length-2));
				return strLink.substring(0, strLink.length-2);
			} else {

				return strLink;
			}
		}
		return strLink;


	},
	getAssignedScripts: function() {
		console.log("getAssignedScripts oppid = " + this._id);
		return MyScripts.find({userId: Meteor.userId(), "opportunities.oppID": this._id});
	},
	hasScripts: function() {

		var hasScripts = MyScripts.find({userId: Meteor.userId()}).count();
		if (hasScripts > 0) {
			return true;
		} else {
			return false;
		}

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
});

Template.opportunityPageModal.events = {

	'click .savebttn': function(e) {
		e.preventDefault();
		var selScriptId = $('#script-list-multi option:selected').val();
		var oppID = $('input[id=hdnOppID]').attr('value');

		Meteor.call('assignOpportunity', selScriptId, oppID);
		//now close the dialog box
		$('#modal-assign-script').modal("hide");

		return true;
	},
	'click .saveAssignScripts': function(e) {
		//from inline assign scripts dialog in opps detail modal
		e.preventDefault();

		var selScriptId = $('input:checkbox[name=chkSelScript]:checked').map(function() { return this.value; }).get();

        if (selScriptId.length == 0){
            MeteorisFlash.set('danger', 'You must select at least one script to assign to an opportunity');
            return false;
        } else {
            var oppID = $('input[id=hdnOppID]').attr('value');
            Meteor.call('assignOpportunity', selScriptId, oppID);
            $('#script-list-modal-container').empty();
            //now close the dialog box
			$('#divAssignScript').hide();
			 MeteorisFlash.set('success', 'Script(s) successfully assigned');
            return true;
        }
	},
	'click .assign-script-link': function(e) {
		e.preventDefault();
		$('input[id=hdnOppID]').val(this._id);
		return true;

	},
	'click .link-from-modal': function (e) {
		//remove modal backdrop when user clicks assigned script link
		$('.modal-backdrop').remove();
	},
	'click .toggleAssignScript': function(e) {

  	  var isHidden = $('#divAssignScript').is(':hidden');

  	  if (isHidden == true ) {
  		  $('#divAssignScript').show();
		  $('input[id=hdnOppID]').val(this._id);
		  var hddnOppId = this._id;
		  var hasScripts = MyScripts.find({userId: Meteor.userId()});
          var scriptList = MyScripts.find({userId: Meteor.userId(), "opportunities.oppID": { $ne: hddnOppId} });

          var innerHtml = "";

		  if (hasScripts.count() == 0){
              innerHtml = "<p>You don't have any scripts to assign.";
              innerHtml = innerHtml + "&nbsp;<a class='add-script-modal-link' href='/myscript/submit'>Add a new script now</a></p>";
          }
		  else if (scriptList.count() == 0) {
			  innerHtml = "<p>All scripts have been assigned to this opportunity</p>";
			  innerHtml = innerHtml + "<p><a class='add-script-modal-link' href='/myscript/submit'>Add a new script</a></p>";
		  } else {
			  scriptList.forEach(function(obj){
	              innerHtml = innerHtml + '<input type="checkbox" style="margin: 8px;" name="chkSelScript" id="modal-'+obj._id+'" value="'+obj._id+'"/>';
	              innerHtml = innerHtml + '<label for="modal-'+obj._id+'">'+obj.title+' </label><br />';
	          });
		  }

          $('#script-list-modal-container').append(innerHtml);
  	  }
      else  {
  		  $('#divAssignScript').hide();
		  $('input[id=hdnOppID]').val('');
		  $('#script-list-modal-container').empty();
		  //uncheck any checked selections
  	  }
  	  return true;
    },
	'click .add-script-modal-link': function (e) {
        $('.modal-backdrop').remove();
    },
	'click .watchable': function(e) {
		e.preventDefault();
		var mode = $(e.target).attr("class");
		console.log("watchable click: " + mode);
		Meteor.call('watchOpp', this._id, mode);
		return true;
	}


};
