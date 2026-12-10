const mongoose = require('mongoose');
require('dotenv').config();

async function migrateTargetRoles() {
  console.log('Connecting to database for targetRoles migration...');
  await mongoose.connect(process.env.MONGO_URI);
  const db = mongoose.connection.db;
  const questionsColl = db.collection('questions');

  const total = await questionsColl.countDocuments();
  console.log(`Total questions in DB: ${total}`);

  const cursor = questionsColl.find({});
  let updatedCount = 0;
  const bulkOps = [];

  while (await cursor.hasNext()) {
    const q = await cursor.next();
    const existingRoles = Array.isArray(q.targetRoles) ? [...q.targetRoles] : [];
    const rolesSet = new Set(existingRoles);

    const companies = Array.isArray(q.companies) ? q.companies : [];
    const diff = q.difficulty || 'medium';

    if (companies.includes('tcs')) {
      if (diff === 'advanced') {
        rolesSet.add('tcs_prime');
      } else if (diff === 'hard') {
        rolesSet.add('tcs_prime');
        rolesSet.add('tcs_digital');
      } else if (diff === 'medium') {
        rolesSet.add('tcs_digital');
        rolesSet.add('tcs_ninja');
      } else if (diff === 'easy') {
        rolesSet.add('tcs_ninja');
      }
    }

    if (companies.includes('infosys')) {
      if (diff === 'advanced' || diff === 'hard') {
        rolesSet.add('infosys_sp');
      }
      if (diff === 'medium' || diff === 'easy') {
        rolesSet.add('infosys_se');
      }
    }

    if (companies.includes('capgemini')) {
      if (diff === 'advanced' || diff === 'hard') {
        rolesSet.add('capgemini_exceller');
      }
      if (diff === 'medium' || diff === 'easy') {
        rolesSet.add('capgemini_analyst');
      }
    }

    if (companies.includes('accenture')) {
      rolesSet.add('accenture_ase');
    }

    if (companies.includes('wipro')) {
      if (diff === 'advanced' || diff === 'hard') {
        rolesSet.add('wipro_turbo');
      }
      if (diff === 'medium' || diff === 'easy') {
        rolesSet.add('wipro_nlth');
      }
    }

    if (companies.includes('cognizant')) {
      if (diff === 'advanced' || diff === 'hard') {
        rolesSet.add('cognizant_elevate');
      }
      if (diff === 'medium' || diff === 'easy') {
        rolesSet.add('cognizant_genc');
      }
    }

    const newRoles = Array.from(rolesSet);
    // Compare sets
    const hasChanged = newRoles.length !== existingRoles.length || newRoles.some((r) => !existingRoles.includes(r));
    if (hasChanged) {
      bulkOps.push({
        updateOne: {
          filter: { _id: q._id },
          update: { $set: { targetRoles: newRoles } }
        }
      });
      updatedCount++;
    }

    if (bulkOps.length >= 500) {
      await questionsColl.bulkWrite(bulkOps);
      bulkOps.length = 0;
      console.log(`Processed ${updatedCount} updates so far...`);
    }
  }

  if (bulkOps.length > 0) {
    await questionsColl.bulkWrite(bulkOps);
  }

  console.log(`TargetRoles migration completed! Updated ${updatedCount} questions.`);

  const rolesAgg = await questionsColl.aggregate([
    { $unwind: '$targetRoles' },
    { $group: { _id: '$targetRoles', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]).toArray();

  console.log('\nDistribution by targetRole after migration:');
  rolesAgg.forEach((r) => console.log(`  ${r._id}: ${r.count}`));

  await mongoose.disconnect();
}

if (require.main === module) {
  migrateTargetRoles().catch((err) => {
    console.error('Migration failed:', err);
    process.exit(1);
  });
}

module.exports = { migrateTargetRoles };
