
// 1. HTML 요소 가져오기

const checkboxes = document.querySelectorAll(
    '.check-item input'
);

const totalElement = document.getElementById('total');
const completedElement = document.getElementById('completed');
const remainingElement = document.getElementById('remaining');
const percentElement = document.getElementById('percent');
const progressBar = document.getElementById('progress-bar');
const message = document.getElementById('message');

const memo = document.getElementById('memo');
const reviewer = document.getElementById('reviewer');
const reviewDate = document.getElementById('review-date');

const resetBtn = document.getElementById('reset-btn');
const copyBtn = document.getElementById('copy-btn');

const storageKey = 'churchChecklist2027';


// 2. 검수 진행률 계산

function updateProgress() {

    const total = checkboxes.length;

    let completed = 0;

    checkboxes.forEach(function (checkbox) {

        if (checkbox.checked) {
            completed++;
        }

        checkbox.parentElement.classList.toggle(
            'done',
            checkbox.checked
        );

    });

    const remaining = total - completed;

    const percent = total > 0
        ? Math.round((completed / total) * 100)
        : 0;

    totalElement.textContent = total;
    completedElement.textContent = completed;
    remainingElement.textContent = remaining;

    percentElement.textContent = percent + '%';

    progressBar.style.width = percent + '%';

    if (total > 0 && completed === total) {

        message.textContent =
            '2027년 지구.구역 편성표 검수가 완료되었습니다!';

    } else {

        message.textContent = '';

    }

}


// 3. 자동 저장 기능

function saveData() {

    const checkedStates = Array.from(
        checkboxes,
        checkbox => checkbox.checked
    );

   const data = {
    checks: checkedStates,
    memo: memo.value,
    reviewer: reviewer.value,
    reviewDate: reviewDate.value
};

    try {

        localStorage.setItem(
            storageKey,
            JSON.stringify(data)
        );

    } catch (error) {

        console.error('자동 저장 실패:', error);

    }

}


// 4. 저장된 데이터 불러오기

function loadData() {

    try {

        const saved = localStorage.getItem(storageKey);

        if (saved) {

            const data = JSON.parse(saved);

            checkboxes.forEach(function (checkbox, index) {

                checkbox.checked =
                    data.checks?.[index] === true;

            });

            memo.value = data.memo || '';
reviewer.value = data.reviewer || '';
reviewDate.value = data.reviewDate || '';


        }

    } catch (error) {

        console.error('데이터 불러오기 실패:', error);

    }

    updateProgress();

}


// 5. 체크박스 클릭 이벤트

checkboxes.forEach(function (checkbox) {

    checkbox.addEventListener('change', function () {

        updateProgress();

        saveData();

    });

});


// 6. 메모 자동 저장

memo.addEventListener('input', saveData);
reviewer.addEventListener('input', saveData);
reviewDate.addEventListener('change', saveData);


// 7. 초기화 버튼

resetBtn.addEventListener('click', function () {

    const answer = confirm(
        '체크 상태와 메모를 모두 초기화하시겠습니까?'
    );

    if (answer) {

        checkboxes.forEach(function (checkbox) {

            checkbox.checked = false;

        });

        memo.value = '';
reviewer.value = '';
reviewDate.value = '';
        updateProgress();

        saveData();

    }

});


// 8. 검수 결과 복사

copyBtn.addEventListener('click', async function () {

    let result = '';

    result += '교회 행정자료 검수 체크리스트\n';
    result += '2027년 지구·구역 편성표\n';

    result += '검수자: ';
result += reviewer.value || '미입력';
result += '\n';

result += '검수일: ';
result += reviewDate.value || '미입력';
result += '\n\n';

    checkboxes.forEach(function (checkbox) {

        const item = checkbox.parentElement
            .querySelector('span').textContent;

        const status = checkbox.checked
            ? '[완료]'
            : '[미완료]';

        result += status + ' ' + item + '\n';

    });

    result += '\n검수 진행률: ';
    result += percentElement.textContent;

    result += '\n\n검수 의견 및 수정사항\n';

    result += memo.value || '특이사항 없음';

    try {

        await navigator.clipboard.writeText(result);

        alert('검수 결과가 복사되었습니다.');

    } catch (error) {

        alert('복사하지 못했습니다. 브라우저 권한을 확인해 주세요.');

    }

});


// 9. 웹페이지 실행 시 데이터 불러오기

loadData();

// 10. 인쇄 및 PDF 저장 기능

const printBtn = document.getElementById('print-btn');
const printMemo = document.getElementById('print-memo');

window.addEventListener('beforeprint', function () {

    printMemo.textContent =
        memo.value || '특이사항 없음';

});

printBtn.addEventListener('click', function () {

    window.print();

});

window.print();