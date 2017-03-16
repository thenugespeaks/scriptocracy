/* OPPORTUNITIES */
/*
Router.route('oppsIndex', {
  path: 'opportunities/index/:limit?/',
  controller: Opportunities2Controller,
  action: 'index',
});
*/

Router.route('opportunities/index/:limit?/', {
  name: 'oppsIndex',
  controller: Opportunities2Controller,
  action: 'index',
});

/*
Router.route('opportunities2/insert/', {
  name: 'oppsInsert',
  controller: Opportunities2Controller,
  action: 'insert',
});
Router.route('opportunities2/update/:_id?', {
  name: 'oppsUpdate',
  controller: Opportunities2Controller,
  action: 'update',
});
*/
Router.route('opportunities/view/:_id?', {
  name: 'oppsView',
  controller: Opportunities2Controller,
  action: 'view',
});

Router.route('opportunityPageView', {
  path: '/opportunities/opportunity_page/:_id?',
  waitOn: function() {
      console.log("ROUTE opportunity_page/this._id = " + this.params._id);
    return [
      //Meteor.subscribe('opportunities'),
       Meteor.subscribe('opportunities', this.params._id, { $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}),
       Meteor.subscribe('comments', this.params._id),
       Meteor.subscribe('myscripts'),
       Meteor.subscribe('users'),
       Meteor.subscribe("userData")
    ];
  },
  data: function() {
    return Opportunities.findOne(this.params._id);
  }
});

Router.route('opportunityEdit', {
  path: '/opportunities/:_id/edit',
  waitOn: function() {
    return [
    //Meteor.subscribe('singleOpportunity', this.params._id),
    Meteor.subscribe('tags'),
    Meteor.subscribe('myscripts')
    ];
  },
  data: function() {
    console.log("router.js: opportunity edit id = " + this.params._id)
    return Opportunities.findOne(this.params._id);
  }
});

Router.route('opportunitySubmit', {
  path: '/opportunity/submit',
  waitOn: function() {
    return [
      Meteor.subscribe('tags'),
      Meteor.subscribe('myscripts')
    ];
  },
  disableProgress: true
});


Router.route('opportunityPage', {
  path: '/opportunities/page/opportunity_page/:_id?',
  waitOn: function() {
    return [
    //Meteor.subscribe('opportunities'),
    //Meteor.subscribe('opportunities', this.params._id, { $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}),
    Meteor.subscribe('comments', this.params._id),
    Meteor.subscribe('myscripts'),
    Meteor.subscribe('users'),
    Meteor.subscribe("userData")
    ];
  },
  controller: Opportunities2Controller,
  data: function() {
    return Opportunities.findOne(this.params._id);
  }
});

/* EOF OPPORTUNITIES */
