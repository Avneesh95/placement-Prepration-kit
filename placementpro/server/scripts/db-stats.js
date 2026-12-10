const mongoose = require('mongoose');
require('dotenv').config();

async function main() {
  await mongoose.connect(process.env.MONGO_URI);
  const db = mongoose.connection.db;
  
  const total = await db.collection('questions').countDocuments();
  console.log('Total questions:', total);
  
  const byDiff = await db.collection('questions').aggregate([
    { $group: { _id: '$difficulty', count: { $sum: 1 } } },
    { $sort: { _id: 1 } }
  ]).toArray();
  console.log('\nBy difficulty:');
  byDiff.forEach(d => console.log(`  ${d._id}: ${d.count}`));
  
  const advBySubject = await db.collection('questions').aggregate([
    { $match: { difficulty: 'advanced' } },
    { $group: { _id: '$subject', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]).toArray();
  console.log('\nAdvanced by subject:');
  advBySubject.forEach(d => console.log(`  ${d._id}: ${d.count}`));
  
  const byRole = await db.collection('questions').aggregate([
    { $unwind: '$targetRoles' },
    { $group: { _id: '$targetRoles', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]).toArray();
  console.log('\nBy targetRole:');
  byRole.forEach(d => console.log(`  ${d._id}: ${d.count}`));
  
  const advByTopic = await db.collection('questions').aggregate([
    { $match: { difficulty: 'advanced' } },
    { $group: { _id: { subject: '$subject', topic: '$topic' }, count: { $sum: 1 } } },
    { $sort: { '_id.subject': 1, count: -1 } }
  ]).toArray();
  console.log('\nAdvanced by subject/topic:');
  advByTopic.forEach(d => console.log(`  ${d._id.subject}/${d._id.topic}: ${d.count}`));
  
  const subjects = await db.collection('questions').aggregate([
    { $group: { _id: { subject: '$subject', difficulty: '$difficulty' }, count: { $sum: 1 } } },
    { $sort: { '_id.subject': 1, '_id.difficulty': 1 } }
  ]).toArray();
  console.log('\nBy subject+difficulty:');
  subjects.forEach(d => console.log(`  ${d._id.subject}/${d._id.difficulty}: ${d.count}`));
  
  await mongoose.disconnect();
}

main().catch(err => { console.error(err); process.exit(1); });
