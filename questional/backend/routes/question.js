// 答题页面需要的接口
import Router from '@koa/router';
const router = new Router();

import db from '../config/db.js';

// 1. 先到数据库表 questions 随机获取一道题
router.get('/question', async (ctx) => {
    // 从数据库表 questions 中随机获取一道题
    const [questionrow] = await db.query('SELECT * FROM questions ORDER BY RAND() LIMIT 1');
    console.log(questionrow);
    //const data=rows[0]
    // 同时拿着这道题的id到 options 表中获取跟这道题相关的选项，返回给前端
    const [optionrow] = await db.query('SELECT * FROM options WHERE question_id = ?', [questionrow[0].id]);
    console.log(optionrow);
    ctx.body = {
        options: optionrow.map(row => row.option)
    }

    ctx.body = {
        title: questionrow[0].title,
        question_list_count: 5,
        question_id: questionrow[0].id,
        options: optionrow.map(row => ({
          label: row.label,
          content: row.content,
          is_correct: row.is_correct
        }))
    }
    
});










// 2. 当前端点击下一题时，判断当前答案是否正确，并返回下一道题

router.get('/answer', async (ctx) => {
    const { question_id, answer } = ctx.query;
    console.log(question_id, answer);

    // 根据题号和选项标识判断当前答案是否正确
    const [answerrow] = await db.query('SELECT * FROM options WHERE question_id = ? AND label = ?', [question_id, answer]);
    console.log(answerrow);
    const is_correct = answerrow.length ? answerrow[0].is_correct : 0;

    // 随机获取下一道题，并排除当前题目，避免重复
    const [questionrow] = await db.query('SELECT * FROM questions WHERE id <> ? ORDER BY RAND() LIMIT 1', [question_id]);
    console.log(questionrow);

    // 同时到 options 表中获取跟这道题相关的选项，返回给前端
    const [optionrow] = await db.query('SELECT * FROM options WHERE question_id = ?', [questionrow[0].id]);
    console.log(optionrow);

    ctx.body = {
        is_correct,
        title: questionrow[0].title,
        question_list_count: 5,
        question_id: questionrow[0].id,
        options: optionrow.map(row => ({
            label: row.label,
            content: row.content,
            is_correct: row.is_correct
        }))
    }
});
















// 3. 当前端提交完了所有题的答案时，根据 response_answers 表中的数据，计算出用户回答的得分
// 并将得分返回给前端













export default router;