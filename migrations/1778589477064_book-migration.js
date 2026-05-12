
export const up = (pgm)=>{
    pgm.createTable('books',{
        id: {
            type: 'serial',
            primaryKey: true 
        },
        book_name: {
            type: 'varchar(100)',
            notNull: true
        },
        book_detail: {
            type: 'varchar(300)',
            notNull: true,
        },
        author_name: {
            type: 'varchar(100)',
            notNull: true 
        },
        publish_date: {
            type: 'date',
            notNull: true,
            check: 'publish_date <= CURRENT_DATE' 
        },
        price: {
            type: 'numeric',
            notNull: true,
            check: 'price >= 0'
        }
    })
}

export const down = (pgm) => {
    pgm.dropTable('books')
}