/*
var getCurrentRolesHelper = function() {
		var scriptId = Session.get('selectedScriptId');
    if (scriptId){
      if (scriptId != -1) {
        return ScriptRoles.find({scriptID: scriptId});
      }
    } else {
      Session.set('selectedScriptId','-1');
      return false;
    }

};
*/

Template.actorItem.rendered = function(){
    //Session.set('searchCategoryParms', '');
    //Session.set('searchActorTextParms','');
    //Session.set('searchTagParms','');
};
Template.actorsIndex.helpers({
  oppListOppWatchList: function(){
    //alert("userid = " + Meteor.userId());
    //return Opportunities.find({watchers: {userId: Meteor.userId()}},{sort: ["deadline", "desc"]});
    return Opportunities.find({'watchers.userId' : Meteor.userId()},{title: 1, deadline: 1}, {sort: {deadline: 1}});

  },
  getActorNameHeader: function(){

     var actor = Actors.findOne({_id: Session.get('actorDetailId')});

     if(actor) {
         var strActor = actor.FirstName + ' ' + actor.LastName;
          return strActor;
     }

  },
  getActorCount: function(){
      var actorCount = Session.get('actorCount');
      if (actorCount != null){
          return actorCount;
      } else {
          actorCount = Actors.find().count();
          Session.set('actorCount', actorCount);
          return actorCount;
      }

  },
  getActorsThisWeek: function(){
      //7 days ago
      var d = new Date();
      d.setDate(d.getDate()-7);
      //today
      var d2 = new Date();
      d2.setDate(d2.getDate());

      return Actors.find({dateCreated: {$gte: d}, dateCreated: {$lte: d2}}).count();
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
    return MyScripts.find({userId: Meteor.userId()});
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
  },
  makeSearchRangeSliderNoui: function(){

      Meteor.defer(function() {

          import noUiSlider from 'nouislider';
          import wNumb from 'wnumb';

          //var noUiSlider = require('nouislider');
          //var wNumb = require('wnumb');

          var connectSlider = document.getElementById('connectSearch');

          var ageMin = Session.get('searchAgeMin');
          var ageMax = Session.get('searchAgeMax');

          if (ageMin == null || ageMin == '') {
              ageMin = 15;
          }
          if (ageMax == null || ageMax == ''){
              ageMax = 55;
          }

          noUiSlider.create(connectSlider, {
              start: [ageMin, ageMax],
              connect: true,
              step: 5,
              format: wNumb({
                  decimals: 0
              }),
              range: {
                  'min': 0,
                  'max': 100
              }
          });

          var connectBar = document.createElement('div'),
              connectBase = connectSlider.querySelector('.noUi-base');

          // Give the bar a class for styling and add it to the slider.
          connectBar.className += 'connectSearch';
          connectBase.appendChild(connectBar);

          connectSlider.noUiSlider.on('update', function( values, handle, a, b, handlePositions ) {

              var offset = handlePositions[handle];

              // Right offset is 100% - left offset
              if ( handle === 1 ) {
                  offset = 100 - offset;
              }

              // Pick left for the first handle, right for the second.
              connectBar.style[handle ? 'right' : 'left'] = offset + '%';
          });

          var valueMin = document.getElementById('search-min');
          var valueMax = document.getElementById('search-max');

          // When the slider value changes, update the input and span
          connectSlider.noUiSlider.on('update', function( values, handle ) {
              if ( handle ) {
                  valueMax.innerHTML = values[handle];
              } else {
                  valueMin.innerHTML = values[handle];
              }
          });

          connectSlider.noUiSlider.on('set', function(){
        	Session.set('searchAgeMin', document.getElementById('search-min').innerHTML);
            Session.set('searchAgeMax', document.getElementById('search-max').innerHTML);
            Router.current().searchMega();
        });

        var setButton = document.getElementById('chkClear');

        setButton.addEventListener('click', function(){
        	connectSlider.noUiSlider.set([5,95]);
        });

      });

  }


});

Template.actorsIndex.events = {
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
    'click #btnRemove': function(e) {
        e.preventDefault();
        if (confirm("Are you sure want to remove this data?"))
            Router.current().remove(this._id);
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
        //t = Session.get('searchActorParms');
         Session.set('searchActorTextParms',$('#search').val());
        //Router.current().search(t);
    },
    /* check all checkbox */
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
    'click .closebttn': function(e) {
      e.preventDefault();
      Session.set('selectedScriptId','-1');
      Session.set('chkRoleIds', '-1');
      $('#modal-assign-script').modal("hide");
      return true;
    },
    'click .chkRole': function(e) {
      e.preventDefault();

      var roleId = $('#chkRole').value();
      $('input[id=hdnRoleIDs]').value(roleId) ;
      return true;
    },
    'click .actor-edit-link': function(e) {
  		e.preventDefault();
  		$('#modal-actor-detail').modal("hide");
  		$('.modal-backdrop').remove();
  		Router.go('actorsEdit', {_id: Session.get('actorDetailId')});
  	},
    'click .show-new-actors': function(e) {
  		e.preventDefault();
        Session.set('searchNewActors', true);
		Router.current().searchNewActors();
  	},
    opportunitiesWithRank: function(category){
      this.opportunities.rewind();
      console.log("category = " + category);
      return this.opportunities.map(function(opportunities, index, cursor) {
        opportunities._rank = index;

        //iterate through and remove opps based on blacklist
        var myArr = new Array();
        var strBlackList = "";
        var items = Meteor.users.find({_id : Meteor.userId() },{'oppBlacklist': true,'_id':0});
        console.log("items count = " + items.count());

        if (items.fields != undefined){

          items.forEach(function(item) {

            item = items.next();

            strBlackList = item.oppBlacklist;

            console.log("strBlackList = " + strBlackList);

            //print(strBlackList.toString());
            strBlackList = strBlackList.toString();

            myArr = strBlackList.split(",");


          });
          while(items.hasNext()) {

            item = items.next();

            strBlackList = item.oppBlacklist;
            //print(strBlackList.toString());
            strBlackList = strBlackList.toString();

            myArr = strBlackList.split(",");

          }

          return opportunities.find({ $and: [{_id: {$nin: myArr}}, { deadline: {$gte: new Date()}},{ $or: [{userId: Meteor.userId() }, {createdByAdmin: '1'}]}]}, {sort: ["deadline", "desc"]});

        }
        else {
          //return opportunities.find({ deadline: {$gte: new Date()}},{ $or: [{userId: Meteor.userId() }, {createdByAdmin: '1'}]}, {sort: ["deadline", "desc"]});
          return opportunities;
        }




        //return opportunities;
      });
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
