const cron = require('node-cron');
const logger = require('../middleware/logger');

// Import job functions
const { sendReminderEmails } = require('./emailJobs');
const { cleanupExpiredSessions } = require('./cleanupJobs');
const { generateReports } = require('./reportJobs');
const { backupDatabase } = require('./backupJobs');

// Initialize all scheduled jobs
const initializeJobs = () => {
  logger.info('Initializing scheduled jobs...');

  // Send reminder emails daily at 9 AM
  cron.schedule('0 9 * * *', async () => {
    try {
      logger.info('Running daily reminder email job...');
      await sendReminderEmails();
      logger.info('Daily reminder email job completed successfully');
    } catch (error) {
      logger.error('Daily reminder email job failed:', error);
    }
  }, {
    timezone: 'UTC'
  });

  // Cleanup expired sessions every hour
  cron.schedule('0 * * * *', async () => {
    try {
      logger.info('Running session cleanup job...');
      await cleanupExpiredSessions();
      logger.info('Session cleanup job completed successfully');
    } catch (error) {
      logger.error('Session cleanup job failed:', error);
    }
  }, {
    timezone: 'UTC'
  });

  // Generate weekly reports every Sunday at 2 AM
  cron.schedule('0 2 * * 0', async () => {
    try {
      logger.info('Running weekly report generation job...');
      await generateReports();
      logger.info('Weekly report generation job completed successfully');
    } catch (error) {
      logger.error('Weekly report generation job failed:', error);
    }
  }, {
    timezone: 'UTC'
  });

  // Backup database daily at 3 AM
  cron.schedule('0 3 * * *', async () => {
    try {
      logger.info('Running daily database backup job...');
      await backupDatabase();
      logger.info('Daily database backup job completed successfully');
    } catch (error) {
      logger.error('Daily database backup job failed:', error);
    }
  }, {
    timezone: 'UTC'
  });

  logger.info('All scheduled jobs initialized successfully');
};

module.exports = {
  initializeJobs
};
