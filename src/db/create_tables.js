exports.up = (knex) => knex.schema
    .createTable('admin_users', (t) => {
        t.increments('id').primary();
        t.string('login', 64).notNullable().unique();
        t.string('password_hash', 128).notNullable();
    })
    .createTable('news', (t) => {
        t.increments('id').primary();
        t.string('title', 256).notNullable();
        t.text('body').notNullable();
        t.timestamp('published_at').defaultTo(knex.fn.now());
    })
    .createTable('gallery', (t) => {
        t.increments('id').primary();
        t.string('title', 256).notNullable();
        t.string('file_path', 512).notNullable();
        t.timestamp('created_at').defaultTo(knex.fn.now());
    })
    .createTable('submissions', (t) => {
        t.increments('id').primary();
        t.string('name', 128).notNullable();
        t.string('email', 256).notNullable();
        t.text('message').notNullable();
        t.enum('status', ['new', 'read', 'answered']).defaultTo('new');
        t.timestamp('created_at').defaultTo(knex.fn.now());
    })
    .createTable('access_logs', (t) => {
        t.increments('id').primary();
        t.integer('user_id').unsigned().nullable().references('id').inTable('admin_users');
        t.string('action', 64).notNullable();
        t.string('ip', 64).nullable();
        t.timestamp('created_at').defaultTo(knex.fn.now());
    });

exports.down = (knex) => knex.schema
    .dropTableIfExists('access_logs')
    .dropTableIfExists('submissions')
    .dropTableIfExists('gallery')
    .dropTableIfExists('news')
    .dropTableIfExists('admin_users');