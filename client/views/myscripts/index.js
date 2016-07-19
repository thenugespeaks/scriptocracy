Template.myscriptsIndex.helpers({
    initToolTips: function(){
        Meteor.defer(function() {
            $('[data-toggle="tooltip"]').tooltip();
        });
    },
  oppListOppWatchList: function(){
    //alert("userid = " + Meteor.userId());
    //return Opportunities.find({watchers: {userId: Meteor.userId()}},{sort: ["deadline", "desc"]});
    return Opportunities.find({'watchers.userId' : Meteor.userId()},{title: 1, deadline: 1}, {sort: {deadline: 1}});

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
  }

});

Template.myscriptsIndex.events = {
    'click #btnRemove': function(e) {
        e.preventDefault();
        if (confirm("Are you sure want to remove this data?"))
            Router.current().remove(this._id);
    },
    /* sorting by parameter */
    'click #btnSortTitle': function(e) {
        MeteorisGridView.sort('title');
    },
    'click #btnSortStatus': function(e) {
        MeteorisGridView.sort('opportunities.0.oppStatus');
    },
    'click #btnSortOppTitle': function(e) {

      MeteorisGridView.sort('opportunities.title');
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
      var selScriptId = $('#script-list-multi option:selected').val();
      var oppID = $('input[id=hdnOppID]').attr('value');
      Meteor.call('assignOpportunity', selScriptId, oppID);
      //now close the dialog box
      $('#modal-assign-script').modal("hide");

      return true;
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
