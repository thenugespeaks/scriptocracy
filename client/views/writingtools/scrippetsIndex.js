
Template.scrippetsIndex.rendered = function() {
	 $('#showWatchlist').hide();

	 //populate modal title bar
	 var scrippetTitle = Scrippets.findOne({_id: Session.get('scrippetDetailId')});
	 $('#scrippet-title-modal').innerHTML = scrippetTitle.title;

}

Template.scrippetsIndex.helpers({
	initToolTips: function(){
        Meteor.defer(function() {
            $('[data-toggle="tooltip"]').tooltip();
        });
    },
	myCollection: function () {
		var scrippetTagsMS = Session.get('searchScrippetTags');
		var qry = {};

		if (scrippetTagsMS != '' && scrippetTagsMS != null && scrippetTagsMS != 'undefined'){
            if (Array.isArray(scrippetTagsMS)){
                //arrScrippetTagsMS = scrippetTagsMS.split(',');
                qry.tags = {$in: scrippetTagsMS};
            } else {
                qry.tags = scrippetTagsMS;
            }
        }

		return Scrippets.find(qry,{sort: ["dateCreated", "desc"]});
    },
		settings: function () {

	        return {
						showFilter: false,
						filters: ['custom-filter'],
	        		fields: [

							  { key: '_id', label: '', sortable: false, fn: function(oppID, obj) {

									return new Handlebars.SafeString('<a data-toggle="modal" href="#modal-delete-opportunity" class="delete-opportunity-link"\
									 style="line-height: 8px;" \
										id="'+obj.oppID+'-'+obj.scriptID+'"><button class="close">&times;</button></a>');
									}
								},
								{ key: 'upvotes', label: 'Upvotes', cellClass: 'rt-upvotes', fn: function(val, obj) {

										//var strStatus = StyleStatus(obj);
										var arrUpvotes = obj.upvotes;
										var youVoted = Scrippets.find({_id: obj._id, upvotes: {userId: Meteor.userId()}}).count();
										var alreadyVoted ='';
										if (youVoted > 0) {
											//return 'disabled';
											alreadyVoted = 'badge badge-primary alreadyWatching';
										} else {
											//return 'btn -primary watchable';
											alreadyVoted = 'badge badge-watch-unwatch';
										}
										return new Handlebars.SafeString('<a href="#" class="watchable watch watching">\
										<span class="'+alreadyVoted+'" data-toggle="tooltip" id="'+obj._id+'"\
										 data-placement="bottom" title="click to upvote this scrippet"> ' +arrUpvotes.length+'\
												<span class="glyphicon glyphicon-thumbs-up"> </span></span></a>');
								}},
								{ key: 'ownerId', label: 'Owner', fn: function(val, obj) {

										var pic = Meteor.users.findOne({_id: obj.ownerId}).profile.image;
										var ownerName = Meteor.users.findOne({_id: obj.ownerId}).profile.name;
										if (!pic) {
											pic = '/images/noimage.png';
										}

										var strOwner = '<span data-toggle="tooltip" data-placement="bottom" title="posted by '+ownerName+'">\
										<img id="profile-picture-header" class="circular-header cover-header" src="'+pic+'"/></span>';

  									return new Handlebars.SafeString(strOwner);
  									}
  								},
								{
									key: 'title', label: 'title', cellClass: 'rt-title', fn: function(val, obj) {
										var strPrivateOrGlobal = "";

										if (obj.isPrivate){
											strPrivateOrGlobal = '<span class="glyphicon glyphicon-eye-close opp-content-medium" data-toggle="tooltip" title="visible only to you" style="color: #B41111; padding: 2px;"></span>';
										}  else {
											strPrivateOrGlobal = '<span data-toggle="tooltip" title="visible to everyone" class="glyphicon glyphicon-globe opp-content-medium"></span>';
										}

										var strTitle = strPrivateOrGlobal + '&nbsp;<span><a data-toggle="modal" href="#modal-view-scrippet" class="scrippet-detail-link" id="'+obj._id+'">'+obj.title+'</a><br><span class="script-category-small"></span></span>';

										var strLink = "";
										var tags = obj.tags;

										if (tags != null)
										{
											if (tags.length > 0)
											{
												var arrTags = tags.toString().split(",");

												for (var i in arrTags) {
												  strLink = strLink + "<a href='#' class='scrippet-tag-link' id='"+ arrTags[i] + "'><span class='search-tags badge search-tag-badge'>" + arrTags[i] + "</span></a> ";
												}
												return new Handlebars.SafeString(strTitle + '<div style="margin-top: 5px;">'+strLink.substring(0, strLink.length-2)+'</div>');
											} else {
												return new Handlebars.SafeString(strTitle + '<div style="margin-top: 5px;">'+strLink+'</div>');
											}
										}
									}
								},
							    { key: 'dateCreated', label: 'Date Created', cellClass: 'rt-deadline', fn: function(dateCreated, obj) {
										return new Handlebars.SafeString('<span>'+moment(obj.dateCreated).format('MM/DD/YYYY')+'</span><br><span class="'+getDeadlineClass(dateCreated)+'">'+ moment(obj.dateCreated).startOf('day').fromNow()+'</span>');
								} },
							    { key: 'tags', label: 'tags', hidden: true, cellClass: 'rt-notes', fn: function(oppID, obj) {
									var strLink = "";
									var tags = obj.tags;

									if (tags != null)
									{
										if (tags.length > 0)
										{
											var arrTags = tags.toString().split(",");

											for (var i in arrTags) {
											  strLink = strLink + "<span class='search-tags badge search-tag-badge'>" + arrTags[i] + "</span> ";
											}
											return new Handlebars.SafeString(strLink.substring(0, strLink.length-2));
										} else {
											return new Handlebars.SafeString(strLink);
										}
									}

								} }
							]
				};

	    },
	myScriptsList: function(){

		//console.log("inside myscripts_list.js = " + MyScripts.find({userId: Meteor.userId()}).count());

		return MyScripts.find({userId: Meteor.userId()});

	},
	myScrippetsWatchList: function(){
			return Scrippets.find({upvotes: {userId: Meteor.userId()}}, {sort: ["deadline", "asc"]});
	},
	getScriptList: function(){

		console.log("getScriptList for user " + Meteor.userId());
		console.log("getScriptList count " + MyScripts.find({userId: Meteor.userId()}).count());
		return MyScripts.find({userId: Meteor.userId()});
	},
	/*
	saveScriptID: function(myScriptID){

		Session.set('myScriptID', myScriptID);
		console.log('saveScriptID = ' + myScriptID);
	},*/


});

Template.scrippetsIndex.events({
  'click .reactive-table tr': function (event) {
    // set the blog post we'll display details and news for
    var myscript = this;
    //Session.set('post', post);
    //alert('script title = ' + myscript.title);
    return true;
  },
  'click .watchable': function(e) {
	  e.preventDefault();
	  var mode = $(e.target).attr("class");
	  var scrippetId = $(e.target).attr("id");
	  Meteor.call('voteScrippet', scrippetId, mode);
	  return true;
  },
  'click .hideWatchlist': function(e) {
	  console.log("toggling Watchlist display");

	  var currTabElem = document.getElementById('scrippet-reactive-table-container');

	   $('#watchlist-container').hide();
	   $('#toggleDisplayWatchlist').text("Show Watchlist");
	   $('#showWatchlist').show();
	   $('#hideWatchlist').hide();

	   //resize reactive table
	    currTabElem.setAttribute("class", "col-md-12");
	    currTabElem.setAttribute("className", "col-md-12");

	  return true;
  },
  'click .showWatchlist': function(e) {

	  var currTabElem = document.getElementById('scrippet-reactive-table-container');

	  $('#watchlist-container').show();
	  $('#toggleDisplayWatchlist').text("Hide Watchlist");
	  $('#showWatchlist').hide();
	  $('#hideWatchlist').show();
	  //resize reactive table
	   currTabElem.setAttribute("class", "col-md-9");
	   currTabElem.setAttribute("className", "col-md-9");

	  return true;
  },
	'click .scrippet-detail-link': function(e) {
		e.preventDefault();
		var scrippetId = $(e.target).attr("id");
		Session.set('scrippetDetailId', scrippetId);
		//populate modal title bar

		// var scrippetTitle = Scrippets.findOne({_id: scrippetId});
		// $('#scrippet-title-modal').innerHTML = scrippetTitle.title;
		return true;
	},
	'click .scrippet-tag-link': function (e) {
		e.preventDefault();
		var scrippetTag = $(e.target).context.innerHTML;
		Session.set('searchScrippetTags', scrippetTag);
	},
	// 'click .savebttn': function(e) {
	// 	e.preventDefault();
	// 	var selScriptId = $('#script-list-multi option:selected').val();
	// 	var oppID = $('input[id=hdnOppID]').attr('value');
	// 	Meteor.call('assignOpportunity', selScriptId, oppID);
	// 	//now close the dialog box
	// 	$('#modal-assign-script').modal("hide");
	//
	// 	return true;
	// },
	// 'click .savescriptbttn': function(e) {
	// 	e.preventDefault();
	// 	var selScriptId = $('#scrippet-list-multi option:selected').val();
	// 	var scrippetID = $('input[id=hdnScrippetID]').attr('value');
	// 	Meteor.call('assignScrippet', selScriptId, scrippetID);
	// 	//now close the dialog box
	// 	$('#modal-assign-scrippet').modal("hide");
	// 	return true;
	// },
	// 'click .oppNotes': function(e) {
	// 	var noteIDs = e.currentTarget.id;
	// 	var oppNoteMsg =  $('input[name='+noteIDs+'-hdn]').attr('value');
	// 	$('input[name=hdnOppNoteIDs]').val(noteIDs);
	//
	// 	//alert('noteIDs = ' + noteIDs);
	// 	//alert('oppNote = ' + oppNoteMsg);
	//
	// 	$('#modal-oppNote-msg').val(oppNoteMsg);
	//
	// 	$('#modal-opp-note').modal("show");
	//
	// 	return true;
	// },
	// 'click .oppNote-submit': function(e) {
	// 	//e.preventDefault();
	//
	// 	var oppNote = $('#modal-oppNote-msg').val();
	// 	var noteIDs = $('input[name=hdnOppNoteIDs]').attr('value');
	// 	//alert('noteIDs = ' + noteIDs);
	// 	//alert('oppNote = ' + oppNote);
	//
	// 	var notesAttributes = noteIDs + "-" + oppNote;
	//
	// 	Meteor.call('submissionNotes', notesAttributes);
	// 	$('#modal-opp-note').modal("hide");
	// 	return true;
	// },
	'click .statusID': function(e) {
		e.preventDefault();
		//console.log("statusID click val " + e.currentTarget.text);
		Meteor.call('changeStatus', e.currentTarget.id, e.currentTarget.text);
		return true;

	},
	'click .delete-opportunity-link': function(e) {
		e.preventDefault();
		//console.log("delete-opportunity-link click id = " + e.currentTarget.id);

		$('input[id=hdnOppScriptID]').val(e.currentTarget.id);

		var params = e.currentTarget.id.split('-');
		var oppID = params[0];
		var myScriptId = params[1];

		//console.log("oppID = " + oppID + " | scriptID = " + myScriptId);

		var opp = Opportunities.findOne({_id: oppID});
		var myScript = MyScripts.findOne({_id: myScriptId});

		//console.log('Delete ' + opp.title + ' from ' + myScript.title + '?');

		$('#modal-message').html('<b>' + opp.title + '</b> from <b>' + myScript.title + '?</b>');
		return true;

	},
	'hide.bs.modal #modal-assign-scrippet': function(e){
        $('#scrippet-list-container').empty();
    },
    'shown.bs.modal #modal-assign-scrippet': function(e){
        var hddnScrippetId = $('input[id=hdnScrippetID]').val();
        var hasScripts = MyScripts.find({userId: Meteor.userId(), isCampaign: false});
        var scriptList = MyScripts.find({userId: Meteor.userId(), isCampaign: false, "scrippets.scrippetID": { $ne: hddnScrippetId} });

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
                innerHtml = innerHtml + '<input type="checkbox" style="margin: 8px;" name="chkSelScrippetScript" id="'+obj._id+'" value="'+obj._id+'"/>';
                innerHtml = innerHtml + '<label for="'+obj._id+'">'+obj.title+' </label><br />';
            });
        }
        $('#scrippet-list-container').append(innerHtml);

    },
    'click .add-script-modal-link': function (e) {
        $('.modal-backdrop').remove();
    },
	'click .saveAssignScrippetbttn': function(e) {
      e.preventDefault();
      var selScriptId = $('input:checkbox[name=chkSelScrippetScript]:checked').map(function() { return this.value; }).get();

      if (selScriptId.length == 0){
          MeteorisFlash.set('danger', 'You must select at least one script to assign to a scrippet');
          return false;
      } else {
          var scrippetID = $('input[id=hdnScrippetID]').attr('value');
          Meteor.call('assignScrippet', selScriptId, scrippetID);
		  //destroy list box
          $('#scrippet-list-container').empty();
          //now close the dialog box
          $('#modal-assign-scrippet').modal("hide");

          return true;
      }

    },

});
