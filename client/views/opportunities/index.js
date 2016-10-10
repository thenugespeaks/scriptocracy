
Template.oppsIndex.rendered = function() {
    $('#showWatchlist').hide();
    $('#showTrending').hide();
};

Template.oppsIndex.helpers({
  oppListOppWatchList: function(){
    //alert("userid = " + Meteor.userId());
    //return Opportunities.find({watchers: {userId: Meteor.userId()}},{sort: ["deadline", "desc"]});
    return Opportunities.find({'watchers.userId' : Meteor.userId()},{title: 1, deadline: 1}, {sort: {deadline: 1}});

  },
  getOppNameHeader: function(){
     var opp = Opportunities.findOne({_id: Session.get('oppEditId')});
     if (opp){
        return opp.title;
     }
  },
  getOppsCount: function(){
      var oppsCount = Session.get('oppsCount');
      if (oppsCount != null){
          return oppsCount;
      } else {
          oppsCount = Opportunities.find().count();
          Session.set('oppsCount', oppsCount);
          return oppsCount;
      }

  },
  getOppsThisWeek: function(){
      //7 days ago
      var d = new Date();
      d.setDate(d.getDate()-7);

      return Opportunities.find({submitted: {$gte: d}}).count();
  },
  initToolTips: function(){
      Meteor.defer(function() {
          $('[data-toggle="tooltip"]').tooltip();
      });
  },
  hasMoreOportunities: function() {
    this.opportunities.rewind();
    return Router.current().limit() == this.opportunities.fetch().length;
  },
  oppSearch: function(filterParm){
    //alert("userid = " + Meteor.userId());
    return Opportunities.find({category: filterParm});

  },
  getScriptList: function(){
    console.log("getScriptList for user " + Meteor.userId());
    console.log("getScriptList count " + MyScripts.find({userId: Meteor.userId()}).count());
    var hddnOppId = $('input[id=hdnOppID]').val(this._id);
    debugger;
    return MyScripts.find({userId: Meteor.userId(), "opportunities.oppID": { $ne: hddnOppId} });
  },
  getTrendingOpps: function() {
    //return Opportunities.find({deadline: {"$gt": new Date()}}, {sort: [["watches", "desc"], ["commentsCount", "desc"]]});
    //return Opportunities.find({deadline: {"$gte": new Date()}}, {sort: [["watches", "desc"], ["commentsCount", "desc"]], limit: 5});
    return Opportunities.find({ $and: [{ deadline: {$gte: new Date()}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}] }, {sort: [["watches", "desc"], ["commentsCount", "desc"]], limit: 5});
  }

});

Template.oppsIndex.events = {
    'click #btnRemove': function(e) {
        e.preventDefault();
        if (confirm("Are you sure want to remove this data?"))
            Router.current().remove(this._id);
    },
    'click .opp-detail-link': function(e) {
  		e.preventDefault();
  		Session.set('oppDetailId', this._id);
  		//$('input[id=hdnActorID]').val(this._id);
  		return true;

  	},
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
    'click .add-script-modal-link': function (e) {
        $('.modal-backdrop').remove();
    },
    'change #chkOnlyDeadlines':function (e) {
        debugger;
        var isDeadlineOnly = $('#chkOnlyDeadlines').is(':checked');
        Session.set('searchOppDeadlineOnlyParms', isDeadlineOnly);
		Router.current().searchMega(isDeadlineOnly);
    },
    'click .show-new-opps': function(e) {
  		e.preventDefault();
        Session.set('searchNewOpps', true);
        Session.set('searchOppCategoryParms', '');
		Session.set('searchOppTagParms', '');
		Session.set('searchOppLocationMSParms', '');

        $('#search').val('');

		//deselect MultiSelects
		resetMultiSelect('#opp-location-multiselect');
		resetMultiSelect('#opp-category-multiselect');
		resetMultiSelect('#opp-tags-multiselect');

		Router.current().searchNewOpps();
  	},
    /* sorting by parameter */
    'click #btnSortTitle': function(e) {
        MeteorisGridView.sort('title');
    },
    'click #btnSortDeadline': function(e) {
      MeteorisGridView.sort('deadline');
    },
    'keyup #search': function(e, t) {
        e.preventDefault();

        Router.current().search(t);
    },
    /* check all checkbox */
    'change #checkAll': function(e) {
        e.preventDefault();
        var checkboxes = $('.checkAll');
        for (var i = 0, n = checkboxes.length; i < n; i++) {
            checkboxes[i].checked = e.target.checked;
        }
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
    'click .toggleOppWatchlist': function(e) {
  	  console.log("toggling Watchlist display");

  	  var currTabElem = document.getElementById('opp-results');
  	  var btnWatchlistText = $('#toggleOppWatchlist').text();
      var btnTrendingText = $('#toggleOppTrending').text();

  	  if (btnTrendingText == 'Hide Trending' && btnWatchlistText == 'Hide Watchlist') {
  		  $('#opp-watchlist').hide();
  		  $('#toggleOppWatchlist').text('Show Watchlist');
  		  //resize reactive table
     	    currTabElem.setAttribute("class", "col-md-10");
     	    currTabElem.setAttribute("className", "col-md-10");
  	  }
      else if (btnTrendingText == 'Hide Trending' && btnWatchlistText == 'Show Watchlist') {
  		  $('#opp-watchlist').show();
  		  $('#toggleOppWatchlist').text('Hide Watchlist');
  		  //resize reactive table
     	    currTabElem.setAttribute("class", "col-md-8");
     	    currTabElem.setAttribute("className", "col-md-8");
  	  }
      else if (btnTrendingText == 'Show Trending' && btnWatchlistText == 'Show Watchlist') {
  		  $('#opp-watchlist').show();
  		  $('#toggleOppWatchlist').text('Hide Watchlist');
  		  //resize reactive table
     	    currTabElem.setAttribute("class", "col-md-10");
     	    currTabElem.setAttribute("className", "col-md-10");
  	  }
      else if (btnTrendingText == 'Show Trending' && btnWatchlistText == 'Hide Watchlist') {
  		  $('#opp-watchlist').hide();
  		  $('#toggleOppWatchlist').text('Show Watchlist');
  		  //resize reactive table
     	    currTabElem.setAttribute("class", "col-md-12");
     	    currTabElem.setAttribute("className", "col-md-12");
  	  }

      else {
  		  $('#opp-watchlist').show();
  		  $('#toggleOppWatchlist').text('Hide Watchlist');
  		  //resize reactive table
     	    currTabElem.setAttribute("class", "col-md-9");
     	    currTabElem.setAttribute("className", "col-md-9");
  	  }

  	  return true;
    },
    'click .toggleOppTrending': function(e) {
  	  console.log("toggling trending display");

  	  var currTabElem = document.getElementById('opp-results');
  	  var btnWatchlistText = $('#toggleOppWatchlist').text();
      var btnTrendingText = $('#toggleOppTrending').text();

  	  if (btnTrendingText == 'Hide Trending' && btnWatchlistText == 'Hide Watchlist') {
  		  $('#opp-trending').hide();
  		  $('#toggleOppTrending').text('Show Trending');
  		  //resize reactive table
     	    currTabElem.setAttribute("class", "col-md-10");
     	    currTabElem.setAttribute("className", "col-md-10");
  	  }
      else if (btnTrendingText == 'Hide Trending' && btnWatchlistText == 'Show Watchlist') {
  		  $('#opp-trending').hide();
  		  $('#toggleOppTrending').text('Show Trending');
  		  //resize reactive table
     	    currTabElem.setAttribute("class", "col-md-12");
     	    currTabElem.setAttribute("className", "col-md-12");
  	  }
      else if (btnTrendingText == 'Show Trending' && btnWatchlistText == 'Show Watchlist') {
  		  $('#opp-trending').show();
  		  $('#toggleOppTrending').text('Hide Trending');
  		  //resize reactive table
     	    currTabElem.setAttribute("class", "col-md-10");
     	    currTabElem.setAttribute("className", "col-md-10");
  	  }
      else if (btnTrendingText == 'Show Trending' && btnWatchlistText == 'Hide Watchlist') {
  		  $('#opp-trending').show();
  		  $('#toggleOppTrending').text('Hide Trending');
  		  //resize reactive table
     	    currTabElem.setAttribute("class", "col-md-8");
     	    currTabElem.setAttribute("className", "col-md-8");
  	  }

      else {
  		  $('#opp-watchlist').show();
  		  $('#toggleOppWatchlist').text('Hide Watchlist');
  		  //resize reactive table
     	    currTabElem.setAttribute("class", "col-md-9");
     	    currTabElem.setAttribute("className", "col-md-9");
  	  }

  	  return true;
    },
    /* remove all selected item */
    'click #btnRemoveAll': function(e) {
        e.preventDefault();
        var checkboxes = $('.checkAll');
        var checkedLength = 0;
        for (var i = 0; i < checkboxes.length; i++) {
            if (checkboxes[i].checked) {
                checkedLength++;
            }
        }

        if (checkedLength > 0) {
            if (confirm("Are you sure want to remove? (total " + checkedLength + " data will be removed)")) {
                // loop over them all
                for (var i = 0; i < checkboxes.length; i++) {
                    // And stick the checked ones onto an array...
                    if (checkboxes[i].checked) {
                        Router.current().remove($(checkboxes[i]).val());
                    }
                }
            }
        } else {
            MeteorisFlash.set('danger', 'Please Select Some data which You Want to Remove');
        }

        //set checkAll header to uncheck
        $('#checkAll').attr("checked", false);
    },
};
