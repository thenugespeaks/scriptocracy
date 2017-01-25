
Template.myscriptsList.rendered = function() {

	var divStr = '<a style="position: absolute; left: -100px; \
	top: 10px;" href="/myscript/submit"><span class="glyphicon glyphicon-plus"></span> Add Script</a>' + this.find('.input-group').innerHTML;

	divStr = divStr + '<div><button id="showWatchlist" class="showWatchlist btn-landing btn-primary-landing outline">Show Watchlist</button></div>';
	this.find('.input-group').innerHTML = divStr;

	 $('#showWatchlist').hide();

}

Template.myscriptsList.helpers({
	initToolTips: function(){
        Meteor.defer(function() {
            $('[data-toggle="tooltip"]').tooltip();
        });
    },
	myCollection: function () {

			MyScriptOpps = new Mongo.Collection(null);

			MyScripts.find(
		  {
				userId: Meteor.userId(),
				isCampaign: false
		  },
			{
				'opportunities': 1
			}
		).forEach(function(obj){

				console.log(obj.opportunities.length);
			if(obj.opportunities.length > 0){
				for (i=0; i< obj.opportunities.length; i++){

					//returns one array element
					var myOpps = Opportunities.find({_id: obj.opportunities[i].oppID}).fetch();

					if (myOpps.length > 0) {
						MyScriptOpps.insert(
							{
								'title': obj.title,
								'type': obj.type,
								'userId': obj.userId,
								'oppStatus': obj.opportunities[i].oppStatus,
								'oppID': obj.opportunities[i].oppID,
								'oppNote': obj.opportunities[i].notes,
								'oppTitle': myOpps[0].title,
								'oppDeadline': myOpps[0].deadline,
								'oppCategory': myOpps[0].category,
								'oppDateStarted': obj.opportunities[i].dateStarted,
								'oppDateSent': obj.opportunities[i].dateSent,
								'oppDateRejected': obj.opportunities[i].dateRejected,
								'oppDateAccepted': obj.opportunities[i].dateAccepted,
								'isOpenEnded': myOpps[0].isOpenEnded,
								'scriptID': obj._id

							}
						)

					}

				}

			} else {
				//what to do if scripts have no opps assigned?
				MyScriptOpps.insert(
					{
						'title': obj.title,
						'type': obj.type,
						'userId': Meteor.userId(),
						'oppStatus': obj.userId,
						'oppID': '',
						'oppNote': '',
						'oppTitle': '',
						'oppDeadline': '',
						'oppCategory': '',
						'oppDateStarted': '',
						'oppDateSent': '',
						'oppDateRejected': '',
						'oppDateAccepted': '',
						'isOpenEnded': '',
						'scriptID': obj._id

					}
				)
			}

		});

		return MyScriptOpps.find({},{sort: ["oppDeadline", "desc"]});
    },
		settings: function () {

	        return {
						showFilter: true,
	        		fields: [

							  { key: '_id', label: 'X', sortable: false, fn: function(oppID, obj) {

									return new Handlebars.SafeString('<a data-toggle="modal" href="#modal-delete-opportunity" class="delete-opportunity-link"\
									 style="line-height: 8px;" \
										id="'+obj.oppID+'-'+obj.scriptID+'"><button class="close">&times;</button></a>');
									}
								},
								{ key: 'oppStatus', label: 'Status', fn: function(val, obj) {

										var strStatus = StyleStatus(obj);
										return new Handlebars.SafeString(strStatus);
								}},
								{
									key: 'title', label: 'Script', fn: function(val, obj) {
										return new Handlebars.SafeString('<a href="myscripts/'+ obj.scriptID+'">'+obj.title+'</a><br><span class="script-category-small">'+obj.type+'</span>');
									}
								},
								{ key: 'oppTitle', label: 'Opportunity', fn: function(val, obj) {

									var strStatusDate = getScriptStatusDateText(obj);
									return new Handlebars.SafeString('<a data-toggle="modal" href="#modal-opp-detail" class="opp-detail-link2" id="'+obj.oppID+'">'+obj.oppTitle + '</a><br><span> ' + strStatusDate + '</span>');

								} },
							    { key: 'oppDeadline', label: 'Deadline', cellClass: 'rt-deadline', fn: function(oppDeadline, obj) {
									if (obj.isOpenEnded){
										return new Handlebars.SafeString('<span style="color: white; background-color: #7dbefa;padding: 5px;">Open Ended</span>');
									} else {
										return new Handlebars.SafeString('<span>'+moment(oppDeadline).format('MM/DD/YYYY')+'</span><br><span class="'+getDeadlineClass(oppDeadline)+'">'+ moment(oppDeadline).startOf('day').fromNow()+'</span>');
									}
								} },
							    { key: 'oppNote', label: 'Notes', cellClass: 'rt-notes', fn: function(oppID, obj) {
									if (obj.oppNote.length > 0){
										return new Handlebars.SafeString('<a href="#" id="oppNotes~'+obj.oppID +'~'+obj.scriptID+'" data-toggle="tooltip" title="'+obj.oppNote+'" data-type="textarea" class="oppNotes" name="oppNotes" data-pk="1"><i class="glyphicon glyphicon-list-alt"></i></a><input type="hidden" name="oppNotes~'+obj.oppID +'~'+obj.scriptID+'~hdn" value="'+obj.oppNote+'"/>');
									} else {
										return new Handlebars.SafeString('<a href="#" id="oppNotes~'+obj.oppID +'~'+obj.scriptID+'" data-type="textarea" class="oppNotes" name="oppNotes" data-pk="1"><i class="glyphicon glyphicon-plus"></i></a><input type="hidden" name="oppNotes-'+obj.oppID +'~'+obj.scriptID+'~hdn" value="'+obj.oppNote+'"/>');

									}
								} }
							]
				};

	    },
	myScriptsList: function(){

		//console.log("inside myscripts_list.js = " + MyScripts.find({userId: Meteor.userId()}).count());

		return MyScripts.find({userId: Meteor.userId()});

	},
	myScriptsOppWatchList: function(){
			//console.log("userid = " + Meteor.userId());

			console.log("oppwatchlist count = " + Opportunities.find({watchers: {userId: Meteor.userId()}}).count());
			return Opportunities.find({watchers: {userId: Meteor.userId()}}, {sort: ["deadline", "asc"]});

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

Template.myscriptsList.events({
  'click .reactive-table tr': function (event) {
    // set the blog post we'll display details and news for
    var myscript = this;
    //Session.set('post', post);
    //alert('script title = ' + myscript.title);
    return true;
  },
  'click .hideWatchlist': function(e) {
	  console.log("toggling Watchlist display");

	  var currTabElem = document.getElementById('myScript-reactive-table-container');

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

	  var currTabElem = document.getElementById('myScript-reactive-table-container');

	  $('#watchlist-container').show();
	  $('#toggleDisplayWatchlist').text("Hide Watchlist");
	  $('#showWatchlist').hide();
	  $('#hideWatchlist').show();
	  //resize reactive table
	   currTabElem.setAttribute("class", "col-md-9");
	   currTabElem.setAttribute("className", "col-md-9");

	  return true;
  },
	'click .opp-detail-link2': function(e) {
		e.preventDefault();
		Session.set('oppDetailId', e.currentTarget.id);
		return true;
	},
	'click .opp-detail-link': function(e) {
		e.preventDefault();
		Session.set('oppDetailId', this._id);
		return true;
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
	'hide.bs.modal #modal-assign-script': function(e){
        $('#script-list-container').empty();
    },
    'shown.bs.modal #modal-assign-script': function(e){
        var hddnOppId = $('input[id=hdnOppID]').val();
        var hasScripts = MyScripts.find({userId: Meteor.userId()});
        var scriptList = MyScripts.find({userId: Meteor.userId(), isCampaign: false, "opportunities.oppID": { $ne: hddnOppId} });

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
                innerHtml = innerHtml + '<input type="checkbox" style="margin: 8px;" name="chkSelScript" id="'+obj._id+'" value="'+obj._id+'"/>';
                innerHtml = innerHtml + '<label for="'+obj._id+'">'+obj.title+' </label><br />';
            });
        }

        $('#script-list-container').append(innerHtml);

    },
    'click .savebttn': function(e) {
      e.preventDefault();
      var selScriptId = $('input:checkbox[name=chkSelScript]:checked').map(function() { return this.value; }).get();

      if (selScriptId.length == 0){
          MeteorisFlash.set('danger', 'You must select at least one script to assign to an opportunity');
          return false;
      } else {
          var oppID = $('input[id=hdnOppID]').attr('value');
          Meteor.call('assignOpportunity', selScriptId, oppID);
        //   //uncheck selections
        //   $('input:checkbox[name=chkSelScript]').attr('checked', false);
          $('#script-list-container').empty();
          //now close the dialog box
          $('#modal-assign-script').modal("hide");

          return true;
      }

  },
	'click .savescriptbttn': function(e) {
		e.preventDefault();
		var selScriptId = $('#script-list-multi option:selected').val();
		var oppID = $('input[id=hdnOppID]').attr('value');
		Meteor.call('assignOpportunity', selScriptId, oppID);
		//now close the dialog box
		$('#modal-assign-script').modal("hide");
		return true;
	},
	'click .oppNotes': function(e) {
		var noteIDs = e.currentTarget.id;
		var oppNoteMsg =  $('input[name="'+noteIDs+'~hdn"]').attr('value');
		$('input[name=hdnOppNoteIDs]').val(noteIDs);

		//alert('noteIDs = ' + noteIDs);
		//alert('oppNote = ' + oppNoteMsg);

		$('#modal-oppNote-msg').val(oppNoteMsg);

		$('#modal-opp-note').modal("show");

		return true;
	},
	'click .oppNote-submit': function(e) {
		//e.preventDefault();

		var oppNote = $('#modal-oppNote-msg').val();
		var noteIDs = $('input[name=hdnOppNoteIDs]').attr('value');
		//alert('noteIDs = ' + noteIDs);
		//alert('oppNote = ' + oppNote);

		var notesAttributes = noteIDs + "~" + oppNote;

		Meteor.call('submissionNotes', notesAttributes);
		$('#modal-opp-note').modal("hide");
		return true;
	},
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

	}

});
