'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('questions', [
      {
        id: '550e8400-e29b-41d4-a716-446655440001',
        title: 'Tell me about yourself',
        content: 'Please provide a brief introduction about yourself, your background, and what interests you about this position.',
        type: 'text',
        category: 'Behavioral',
        difficulty: 'easy',
        tags: ['introduction', 'background'],
        options: [],
        timeLimit: 300,
        points: 1,
        isActive: true,
        createdBy: '550e8400-e29b-41d4-a716-446655440000',
        metadata: {},
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440002',
        title: 'What are your strengths and weaknesses?',
        content: 'Please describe your key strengths and areas where you feel you could improve. Provide specific examples.',
        type: 'text',
        category: 'Behavioral',
        difficulty: 'medium',
        tags: ['self-assessment', 'improvement'],
        options: [],
        timeLimit: 300,
        points: 2,
        isActive: true,
        createdBy: '550e8400-e29b-41d4-a716-446655440000',
        metadata: {},
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440003',
        title: 'Explain REST API principles',
        content: 'What are the key principles of REST APIs? Explain with examples.',
        type: 'text',
        category: 'Technical',
        difficulty: 'medium',
        tags: ['api', 'rest', 'web-development'],
        options: [],
        timeLimit: 300,
        points: 3,
        isActive: true,
        createdBy: '550e8400-e29b-41d4-a716-446655440000',
        metadata: {},
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440004',
        title: 'What is the difference between let, const, and var in JavaScript?',
        content: 'Explain the differences between let, const, and var in JavaScript. When would you use each?',
        type: 'text',
        category: 'Technical',
        difficulty: 'medium',
        tags: ['javascript', 'variables', 'es6'],
        options: [],
        timeLimit: 300,
        points: 2,
        isActive: true,
        createdBy: '550e8400-e29b-41d4-a716-446655440000',
        metadata: {},
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440005',
        title: 'Describe a challenging project you worked on',
        content: 'Tell me about a project that was particularly challenging. What made it difficult and how did you overcome the challenges?',
        type: 'text',
        category: 'Behavioral',
        difficulty: 'hard',
        tags: ['project-management', 'problem-solving'],
        options: [],
        timeLimit: 300,
        points: 3,
        isActive: true,
        createdBy: '550e8400-e29b-41d4-a716-446655440000',
        metadata: {},
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('questions', {
      id: [
        '550e8400-e29b-41d4-a716-446655440001',
        '550e8400-e29b-41d4-a716-446655440002',
        '550e8400-e29b-41d4-a716-446655440003',
        '550e8400-e29b-41d4-a716-446655440004',
        '550e8400-e29b-41d4-a716-446655440005'
      ]
    }, {});
  }
};
